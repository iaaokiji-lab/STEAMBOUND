(function () {
  'use strict';
  const { Save, Cloud } = window.SB;
  const el = id => document.getElementById(id);
  const active = () => Save.profiles.active || 'guest';
  const binding = id => 'steambound.cloud.' + id;
  function load(id) {
    const raw = localStorage.getItem(binding(id));
    if (raw === null) return null;
    let entry;
    try { entry = JSON.parse(raw); } catch (_) { /* mensagem de recuperação abaixo */ }
    if (!entry || !/^SB1-[a-f0-9]{64}$/.test(entry.secret) ||
        !Number.isSafeInteger(entry.revision) || entry.revision < 0 || entry.revision > 2147483647) {
      throw new Error('Vínculo local ilegível. Use sua chave para recuperar a campanha ou desvincule este perfil.');
    }
    return entry;
  }
  const store = (id, entry) => localStorage.setItem(binding(id), JSON.stringify(entry));
  let busy = false, view = 0, visibleProfile = null;
  function render(message) {
    if (visibleProfile !== active()) { visibleProfile = active(); view++; }
    let linked, error = Save.profileProtection;
    try { if (!error) linked = load(active()); } catch (e) { error = e.message; }
    let status = 'Perfil sem conta vinculada.';
    if (linked) status = linked.revision > 0 ? 'Conta vinculada · revisão ' + linked.revision :
      'Criação sem confirmação. Guarde a chave e toque em Salvar na nuvem para tentar novamente.';
    el('cloud-status').textContent = error || message || status;
    el('cloud-create').hidden = !!linked || !!error;
    for (const id of ['cloud-send','cloud-show','cloud-unlink','cloud-remove']) el(id).hidden = !linked;
    el('cloud-unlink').hidden = !!Save.profileProtection || (!linked && !error);
    el('cloud-secret').value = '';
  }
  async function act(action) {
    if (busy) return;
    if (Save.profileProtection) { el('cloud-status').textContent = Save.profileProtection; return; }
    const id = active(), started = view;
    busy = true;
    el('cloud-fields').disabled = true;
    try {
      const message = await action(id, action === restore ? null : load(id), started);
      if ((view === started && active() === id) || (action === restore && message)) render(message);
    } catch (e) { if (view === started && active() === id) el('cloud-status').textContent = e.message || 'Falha na conexão.'; }
    finally { busy = false; el('cloud-fields').disabled = false; }
  }
  async function restore(id, entry, started) {
    const name = el('profile-name').value.trim();
    if (!name) throw new Error('Informe acima um nome novo para o perfil recuperado.');
    const secret = el('cloud-secret').value.trim();
    const row = await Cloud.read(secret);
    if (view !== started || active() !== id || el('screen-profiles').hidden) throw new Error('Selecione novamente o perfil antes de recuperar.');
    Save.createProfile(name, Save.readBackup(row.backup));
    let message = 'Campanha recuperada em ' + name + '.';
    try { store(active(), { secret, revision: row.revision }); }
    catch (_) { message += ' A cópia local foi criada, mas o vínculo online não pôde ser salvo. Guarde sua chave.'; }
    window.SB.App.applySettings(); window.SB.UI.renderProfiles();
    return message;
  }
  SB.CloudUI = { render, leave() { view++; el('cloud-secret').value = ''; }, init() {
    el('cloud-create').onclick = () => act(async id => {
      if (Save.protection) throw new Error(Save.protection);
      const backup = Save.exportProgress();
      const secret = Cloud.newKey();
      // Guarde a chave antes da rede para permitir recuperação após resposta interrompida.
      store(id, {secret, revision:0});
      render('Criando conta…');
      const revision = await Cloud.save(secret, 0, backup);
      store(id, {secret, revision});
      return 'Conta criada. Toque em Mostrar chave e guarde uma cópia fora do aparelho.';
    });
    el('cloud-show').onclick = () => {
      window.SB.UI.selectCode(el('cloud-secret'), load(active()).secret);
      el('cloud-status').textContent = 'Chave selecionada. Quem a possuir poderá acessar esta campanha.';
    };
    el('cloud-send').onclick = () => act(async (id, entry) => {
      if (Save.protection) throw new Error(Save.protection);
      const revision = await Cloud.save(entry.secret, entry.revision, Save.exportProgress());
      store(id, {...entry, revision}); return 'Progresso enviado · revisão ' + revision;
    });
    el('cloud-restore').onclick = () => act(restore);
    el('cloud-unlink').onclick = () => {
      const id = active();
      SB.UI.confirm('Desvincular a conta?', 'Guarde a chave para recuperar a cópia online. O progresso local será mantido.', 'Desvincular', () => {
        if (Save.profileProtection || active() !== id) { render('Selecione novamente o perfil antes de desvincular.'); return; }
        try { localStorage.removeItem(binding(id)); render('Conta desvinculada deste perfil.'); }
        catch (_) { render('O aparelho não permitiu alterar o vínculo.'); }
      });
    };
    el('cloud-remove').onclick = () => {
      const selected = active();
      SB.UI.confirm('Excluir conta online?', 'A cópia na nuvem será apagada. Sua campanha neste aparelho continuará disponível.', 'Excluir', () => act(async (id, entry) => {
        if (id !== selected) throw new Error('O perfil mudou.');
        await Cloud.remove(entry.secret, entry.revision);
        localStorage.removeItem(binding(id)); return 'Conta online excluída.';
      }));
    };
  }};
})();

