/**
 * dsh-inventor-mcp — a DSH *configuration* bundle.
 *
 * The wiring DSH actually consumes lives in `cordis.patch.yml`, declared via
 * `package.json#dsh.bundle.patch`: a `@deepseek-ai/dsh-mcp-client` row that
 * starts the Python launcher (`run_inventor_mcp.py`) over stdio and exposes the
 * inventor-mcp-server tool set to the agent.
 *
 * There is no runtime JavaScript to execute here, so this entry point is
 * intentionally empty. It exists so that `package.json#main` resolves to a real
 * file and the package installs cleanly from GitHub, from an npm tarball, or
 * from a release asset.
 */

export const name = "dsh-inventor-mcp";

export default {};
