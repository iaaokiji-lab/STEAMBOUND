(function () {
  'use strict';
  const { Save, Cloud } = window.SB;
  const el = id => document.getElementById(id);
  const active = () => Save.profiles.active || 'guest';
  const binding = id => 'steambound.cloud.' + id;
  const load = id => JSON.parse(localStorage.getItem(binding(id)) || 'null');
  const store = (id, entry) => localStorage.setItem(binding(id), JSON.stringify(entry));
  let busy = false;
  function render(message) {
    const linked = load(active());
    el('cloud-status').textContent = message || (linked ? 'Conta vinculada · revisão ' + linked.revision : 'Perfil sem conta vinculada.');
    el('cloud-create').hidden = !!linked;
    for (const id of ['cloud-send','cloud-show','cloud-unlink','cloud-remove']) el(id).hidden = !linked;
    el('cloud-secret').value = '';
  }
  async function act(action) {
    if (busy) return;
    const id = active();
    busy = true;
    el('cloud-fields').disabled = true;
    try {
      const message = await action(id, load(id));
      render(active() === id || action === restore ? message : undefined);
    } catch (e) { el('cloud-status').textContent = e.message || 'Falha na conexão.'; }
    finally { busy = false; el('cloud-fields').disabled = false; }
  }
  async function restore(id) {
    const name = el('profile-name').value.trim();
    if (!name) throw new Error('Informe acima um nome novo para o perfil recuperado.');
    const secret = el('cloud-secret').value.trim();
    const row = await Cloud.read(secret);
    if (active() !== id) throw new Error('Selecione novamente o perfil antes de recuperar.');
    Save.createProfile(name, Save.readBackup(row.backup));
    store(active(), { secret, revision: row.revision });
    window.SB.App.applySettings(); window.SB.UI.renderProfiles();
    return 'Campanha recuperada em ' + name + '.';
  }
  SB.CloudUI = { render, init() {
    el('cloud-create').onclick = () => act(async id => {
      const secret = Cloud.newKey();
      // Guarde a chave antes da rede para permitir recuperação após resposta interrompida.
      store(id, {secret, revision:0});
      render('Criando conta…');
      const revision = await Cloud.save(secret, 0, Save.exportProgress());
      store(id, {secret, revision});
      return 'Conta criada. Toque em Mostrar chave e guarde uma cópia fora do aparelho.';
    });
    el('cloud-show').onclick = () => {
      el('cloud-secret').value = load(active()).secret;
      el('cloud-secret').focus(); el('cloud-secret').select();
      el('cloud-status').textContent = 'Chave selecionada. Quem a possuir poderá acessar esta campanha.';
    };
    el('cloud-send').onclick = () => act(async (id, entry) => {
      const revision = await Cloud.save(entry.secret, entry.revision, Save.exportProgress());
      store(id, {...entry, revision}); return 'Progresso enviado · revisão ' + revision;
    });
    el('cloud-restore').onclick = () => act(restore);
    el('cloud-unlink').onclick = () => {
      const id = active();
      SB.UI.confirm('Desvincular a conta?', 'Guarde a chave para recuperar a cópia online. O progresso local será mantido.', 'Desvincular', () => {
        localStorage.removeItem(binding(id)); render('Conta desvinculada deste perfil.');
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
