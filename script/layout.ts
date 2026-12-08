import { writeFile } from 'node:fs/promises';

/*

    row | row-reverse + align-items = vertical
    row | row-reverse + justify-content = horizontal

    col | col-reverse + align-items = horizontal
    col | col-reverse + justify-content = vertical

    row + align-items + start = top
    row + align-items + end = bottom
    row + align-items + center = middle
    row + justify-content + start = left
    row + justify-content + end = right
    row + justify-content + center = center

    row-reverse + align-items + start = top
    row-reverse + align-items + end = bottom
    row-reverse + align-items + center = middle
    row-reverse + justify-content + end = left
    row-reverse + justify-content + start = right
    row-reverse + justify-content + center = center

    col + justify-content + start = top
    col + justify-content + end = bottom
    col + justify-content + center = middle
    col + align-items + start = left
    col + align-items + end = right
    col + align-items + center = center

    col-reverse + justify-content + end = top
    col-reverse + justify-content + start = bottom
    col-reverse + justify-content + center = middle
    col-reverse + align-items + start = left
    col-reverse + align-items + end = right
    col-reverse + align-items + center = center

    Units
        10

    Sizes
        s-... = 30em
        m-... = 50em
        l-... = 65em
*/

const units = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default async () => {
    let result = '';

    const sizes = [
        { key: '', open: '', close: '', result: '' },
        // { key: '-s', open: '@media only screen and (min-width: 30em) {\n', close: '}\n', result: '' },
        // { key: '-m', open: '@media only screen and (min-width: 50em) {\n', close: '}\n', result: '' },
        // { key: '-l', open: '@media only screen and (min-width: 65em) {\n', close: '}\n', result: '' },
    ];

    for (const size of sizes) {
        size.result += size.open;

        for (const [name, value] of [
            ['row', 'row'],
            ['col', 'column'],
            ['row-reverse', 'row-reverse'],
            ['col-reverse', 'column-reverse'],
        ]) {
            size.result += `.${name}${size.key}, .${name}-children${size.key}>*`;
            size.result += `{ display: flex; flex-direction: ${value}; }\n`;
        }

        size.result += `.first${size.key}{ order: 1; }\n`;

        size.result += `.last${size.key}{ order: -1; }\n`;

        size.result += `.elastic${size.key}, .elastic-children${size.key}>*{ flex: 1 1 auto; }\n`;

        size.result += `.grow${size.key}{ flex-grow: 1; }\n`;
        size.result += `.grow-none${size.key}{ flex-grow: 0; }\n`;

        size.result += `.shrink${size.key}{ flex-shrink: 1; }\n`;
        size.result += `.shrink-none${size.key}{ flex-shrink: 0; }\n`;

        size.result += `.wrap${size.key}{ flex-wrap: wrap; }\n`;
        size.result += `.wrap-none${size.key}{ flex-wrap: nowrap; }\n`;

        size.result += `.flex${size.key}{ display: flex; }\n`;
        size.result += `.contain${size.key}{ overflow: hidden; text-overflow: ellipsis; }\n`;

        size.result += `${sizes.map((s) => `.row${s.key}.top${size.key}`).join(',')}{ align-items: start; align-content: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.bottom${size.key}`).join(',')}{ align-items: end; align-content: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.middle${size.key}`).join(',')}{ align-items: center; align-content: center; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.left${size.key}`).join(',')}{ justify-items: start; justify-content: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.right${size.key}`).join(',')}{ justify-items: end; justify-content: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.center${size.key}`).join(',')}{ justify-items: center; justify-content: center; }\n`;

        size.result += `${sizes.map((s) => `.row${s.key} .top-self${size.key}`).join(',')}{ align-self: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key} .bottom-self${size.key}`).join(',')}{ align-self: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key} .middle-self${size.key}`).join(',')}{ align-self: center; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key} .left-self${size.key}`).join(',')}{ justify-self: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key} .right-self${size.key}`).join(',')}{ justify-self: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key} .center-self${size.key}`).join(',')}{ justify-self: center; }\n`;

        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.top${size.key}`).join(',')}{ align-items: start; align-content: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.bottom${size.key}`).join(',')}{ align-items: end; align-content: center; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.middle${size.key}`).join(',')}{ align-items: center; align-content: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.left${size.key}`).join(',')}{ justify-items: end; justify-content: end; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.right${size.key}`).join(',')}{ justify-items: start; justify-content: start; }\n`;
        size.result += `${sizes.map((s) => `.row${s.key}.reverse${size.key}.center${size.key}`).join(',')}{ justify-items: center; justify-content: center; }\n`;

        size.result += `${sizes.map((s) => `.col${s.key}.top${size.key}`).join(',')}{ justify-items: start; justify-content: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.bottom${size.key}`).join(',')}{ justify-items: end; justify-content: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.middle${size.key}`).join(',')}{ justify-items: center; justify-content: center; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.left${size.key}`).join(',')}{ align-items: start; align-content: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.right${size.key}`).join(',')}{ align-items: end; align-content: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.center${size.key}`).join(',')}{ align-items: center; align-content: center; }\n`;

        size.result += `${sizes.map((s) => `.col${s.key} .top-self${size.key}`).join(',')}{ justify-self: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key} .bottom-self${size.key}`).join(',')}{ justify-self: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key} .middle-self${size.key}`).join(',')}{ justify-self: center; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key} .left-self${size.key}`).join(',')}{ align-self: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key} .right-self${size.key}`).join(',')}{ align-self: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key} .center-self${size.key}`).join(',')}{ align-self: center; }\n`;

        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.top${size.key}`).join(',')}{ justify-items: end; justify-content: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.bottom${size.key}`).join(',')}{ justify-items: start; justify-content: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.middle${size.key}`).join(',')}{ justify-items: center; justify-content: center; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.left${size.key}`).join(',')}{ align-items: start; align-content: start; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.right${size.key}`).join(',')}{ align-items: end; align-content: end; }\n`;
        size.result += `${sizes.map((s) => `.col${s.key}.reverse${size.key}.center${size.key}`).join(',')}{ align-items: center; align-content: center; }\n`;

        size.result += `.row${size.key}.reverse${size.key}{ flex-direction: row-reverse; }\n`;

        size.result += `.col${size.key}.reverse${size.key}{ flex-direction: column-reverse; }\n`;

        for (const aj of ['align', 'justify']) {
            for (const sci of ['self', 'content', 'items']) {
                for (const [name, value] of [
                    ['end', 'end'],
                    ['start', 'start'],
                    ['center', 'center'],
                    ['stretch', 'stretch'],
                    ['around', 'space-around'],
                    ['evenly', 'space-evenly'],
                    ['between', 'space-between'],
                ]) {
                    size.result += `.${aj}-${sci}-${name}${size.key}{ ${aj}-${sci}: ${value}; }\n`;
                }
            }
        }

        size.result += `.between${size.key}`;
        size.result += `{ justify-content: space-between; }\n`;

        size.result += `.around${size.key}`;
        size.result += `{ justify-content: space-around; }\n`;

        size.result += `.evenly${size.key}`;
        size.result += `{ justify-content: space-evenly; }\n`;

        size.result += `.width-none${size.key}`;
        size.result += `{ width: 0; }\n`;

        size.result += `.width-auto${size.key}`;
        size.result += `{ width: auto; }\n`;

        size.result += `.width-stretch${size.key}`;
        size.result += `{ width: stretch; }\n`;

        size.result += `.width-fit${size.key}`;
        size.result += `{ width: fit-content; }\n`;

        size.result += `.height-none${size.key}`;
        size.result += `{ height: 0; }\n`;

        size.result += `.height-auto${size.key}`;
        size.result += `{ height: auto; }\n`;

        size.result += `.height-stretch${size.key}`;
        size.result += `{ height: stretch; }\n`;

        size.result += `.height-fit${size.key}`;
        size.result += `{ height: fit-content; }\n`;

        size.result += `.basis-none${size.key}`;
        size.result += `{ flex-basis: 0; }\n`;

        size.result += `.basis-auto${size.key}`;
        size.result += `{ flex-basis: auto; }\n`;

        size.result += `.basis-stretch${size.key}`;
        size.result += `{ flex-basis: stretch; }\n`;

        size.result += `.basis-fit${size.key}`;
        size.result += `{ flex-basis: fit-content; }\n`;

        size.result += `.margin-none${size.key}`;
        size.result += `{ margin: 0; }\n`;

        size.result += `.margin-auto${size.key}`;
        size.result += `{ margin: auto; }\n`;

        size.result += `.padding-none${size.key}`;
        size.result += `{ padding: 0; }\n`;

        size.result += `.padding-auto${size.key}`;
        size.result += `{ padding: auto; }\n`;

        size.result += `.margin${size.key}`;
        size.result += `{ margin: 0.25rem; }\n`;

        size.result += `.padding${size.key}`;
        size.result += `{ padding: 0.25rem; }\n`;

        for (let i = 0; i < units.length; i++) {
            const unit = units[i];
            const fontScale = units.length / (units.length / 2);
            const fontAdjusted = unit / fontScale < 0.9 ? 0.9 : unit / fontScale;

            size.result += `.font-${unit}${size.key}`;
            size.result += `{ font-size: ${fontAdjusted}rem; }\n`;

            size.result += `.margin-${unit}${size.key}`;
            size.result += `{ margin: ${unit / units.length}rem; }\n`;

            size.result += `.padding-${unit}${size.key}`;
            size.result += `{ padding: ${unit / units.length}rem; }\n`;

            size.result += `.width-${unit}${size.key}`;
            size.result += `{ width: ${unit * (100 / units.length)}%; }\n`;

            size.result += `.height-${unit}${size.key}`;
            size.result += `{ height: ${unit * (100 / units.length)}%; }\n`;

            size.result += `.basis-${unit}${size.key}`;
            size.result += `{ flex-basis: ${unit * (100 / units.length)}%; }\n`;
        }

        size.result += size.close;
        result += size.result;
    }

    await writeFile('source/layout.css', result);
};
