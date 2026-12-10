// ALEXA-MD ESM command registry. Legacy CommonJS plugins can require this
// module on Node.js >=22.12.0 (require(ESM) interoperability).
const commands = [];

export function cmd(info = {}, handler) {
  if (typeof handler !== 'function') throw new TypeError('Command handler must be a function');
  const data = { ...info, function: handler };
  data.dontAddCommandList ??= false;
  data.desc ??= '';
  data.fromMe ??= false;
  data.category ??= 'misc';
  data.filename ??= 'Not Provided';
  if (typeof data.pattern === 'string') data.pattern = data.pattern.toLowerCase();
  if (Array.isArray(data.alias)) data.alias = data.alias.map(x => String(x).toLowerCase());
  commands.push(data);
  return data;
}

export const AddCommand = cmd;
export const Function = cmd;
export const Module = cmd;
export { commands };
export default { cmd, AddCommand, Function, Module, commands };
