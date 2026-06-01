import "./style.css";

const commit = import.meta.env.VITE_COMMIT_SHA ?? "local";
const deployedAt = new Date().toISOString();

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <main class="shell">
    <section class="panel">
      <p class="eyebrow">Vertics Deploy smoke test</p>
      <h1>Vite app redeploy check</h1>
      <p class="lede">
        This repository has the root package.json and Vite config needed for
        a clean platform deployment test.
      </p>
      <dl class="facts">
        <div>
          <dt>Framework</dt>
          <dd>Vite</dd>
        </div>
        <div>
          <dt>Build</dt>
          <dd>bun run build</dd>
        </div>
        <div>
          <dt>Commit</dt>
          <dd>${commit}</dd>
        </div>
        <div>
          <dt>Rendered</dt>
          <dd>${deployedAt}</dd>
        </div>
      </dl>
    </section>
  </main>
`;
