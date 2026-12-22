/* Conta por chave de recuperação. Somente o envelope cifrado sai do aparelho. */
(function () {
  'use strict';
  const SB = window.SB;
  const url = 'https://xiyojqwegiwnqzrjjaxl.supabase.co/rest/v1/rpc/sb_vault';
  const apikey = 'sb_publishable_TitDiBNLe0Y5DWBzbohnUg_umYt98C_';
  const MAX_ENVELOPE = 65536, MAX_CLEAR = 49124;
  const validRevision = n => Number.isSafeInteger(n) && n > 0 && n <= 2147483647;
  const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  const random = n => crypto.getRandomValues(new Uint8Array(n));

  async function credentials(secret) {
    if (!/^SB1-[a-f0-9]{64}$/.test(secret)) throw new Error('Confira a chave completa, incluindo SB1-.');
    const input = Uint8Array.from(secret.slice(4).match(/../g), b => parseInt(b, 16));
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-512', input));
    const key = await crypto.subtle.importKey('raw', digest.slice(32), 'AES-GCM', false, ['encrypt','decrypt']);
    return { token: hex(digest.slice(0,32)), key };
  }
  async function rpc(params) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false)
      throw new Error('Sem conexão. Ative a internet e tente novamente. O progresso local foi mantido.');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(url, { method: 'POST', headers: { apikey, 'Content-Type': 'application/json' },
        body: JSON.stringify(params), signal: controller.signal, cache: 'no-store', credentials: 'omit' });
      if (response.status >= 500) throw new Error('Servidor de backup indisponível (HTTP '+response.status+'). Tente mais tarde; seu progresso local foi mantido.');
      if (response.status === 429) throw new Error('Servidor ocupado. Tente novamente mais tarde; seu progresso local foi mantido.');
      if (response.status === 401 || response.status === 403) throw new Error('O serviço de backup recusou o acesso (HTTP '+response.status+'). Seu progresso local foi mantido.');
      if (!response.ok) {
        const detail = await response.json().catch(() => ({}));
        if (detail.message === 'revision_conflict') throw new Error('Há outra revisão na nuvem. Recupere-a em um novo perfil antes de enviar.');
        if (detail.code === '23505') throw new Error('Esta conta já foi criada. Mostre a chave e recupere a cópia em um perfil novo.');
        if (detail.code === 'P0002') throw new Error('Conta não encontrada. Confira a chave.');
        throw new Error('A conta não respondeu à operação. Confira a chave e a conexão.');
      }
      try { return await response.json(); }
      catch (_) { throw new Error('Resposta de backup ilegível. A operação pode não ter sido confirmada; seu progresso local foi mantido.'); }
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('O servidor demorou a responder. O envio pode não ter sido confirmado; seu progresso local foi mantido.');
      if (e instanceof TypeError) throw new Error('Sem conexão com a nuvem. A rede ou o servidor de backup pode estar indisponível. Seu progresso local foi mantido.');
      throw e;
    } finally { clearTimeout(timer); }
  }
  SB.Cloud = {
    newKey: () => 'SB1-' + hex(random(32)),
    async save(secret, revision, backup) {
      if (revision !== 0 && (!validRevision(revision) || revision === 2147483647)) throw new Error('Revisão de backup inválida.');
      if (typeof backup !== 'string') throw new Error('Backup inválido.');
      const clear = new TextEncoder().encode(backup);
      if (clear.length > MAX_CLEAR) throw new Error('O backup excede o limite da nuvem (49124 bytes UTF-8). Exporte o código local; nenhum progresso foi apagado.');
      const { token, key } = await credentials(secret), iv = random(12);
      const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, clear));
      const bytes = new Uint8Array(iv.length + encrypted.length);
      bytes.set(iv); bytes.set(encrypted, iv.length);
      const payload = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
      if (payload.length > MAX_ENVELOPE) throw new Error('O backup excede o limite da nuvem. Exporte o código local; nenhum progresso foi apagado.');
      const row = await rpc({ op: revision ? 'write' : 'create', token, expected: revision, payload });
      if (!row || !validRevision(row.revision) || row.revision !== revision + 1)
        throw new Error('O servidor não confirmou a revisão esperada. Não repita o envio sem verificar a cópia online.');
      return row.revision;
    },
    async read(secret) {
      const { token, key } = await credentials(secret);
      const row = await rpc({ op:'read', token });
      if (!row || !validRevision(row.revision) || typeof row.payload !== 'string' ||
          row.payload.length < 64 || row.payload.length > MAX_ENVELOPE || row.payload.length % 4 !== 0 ||
          !/^[A-Za-z0-9+/]+={0,2}$/.test(row.payload)) throw new Error('Resposta de backup inválida. Nenhum perfil foi alterado.');
      try {
        const bytes = Uint8Array.from(atob(row.payload), c => c.charCodeAt(0));
        const clear = await crypto.subtle.decrypt({ name:'AES-GCM', iv: bytes.slice(0,12) }, key, bytes.slice(12));
        return { revision: row.revision, backup: new TextDecoder('utf-8',{fatal:true}).decode(clear) };
      } catch (_) { throw new Error('Não foi possível autenticar o backup cifrado. Nenhum perfil foi alterado.'); }
    },
    async remove(secret, revision) {
      const { token } = await credentials(secret);
      if (!validRevision(revision)) throw new Error('Revisão de backup inválida.');
      const row = await rpc({op:'delete', token, expected:revision});
      if (!row || row.deleted !== true) throw new Error('Exclusão não confirmada. O vínculo local foi mantido.');
      return row;
    }
  };
})();
