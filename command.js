
// command.js

const commands = [];

function cmd(info, func) {
    const data = info;

    data.function = func;

    if (!data.dontAddCommandList) data.dontAddCommandList = false;
    if (!info.desc) info.desc = '';
    if (!data.fromMe) data.fromMe = false;
    if (!info.category) data.category = 'misc';
    if (!info.filename) data.filename = 'Not Provided';

    commands.push(data);

    return data;
}

export {
    cmd,
    commands
};

export const AddCommand = cmd;
export const Function = cmd;
export const Module = cmd;

export default {
    cmd,
    AddCommand: cmd,
    Function: cmd,
    Module: cmd,
    commands
};
