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

        const utility = (name: string, rules: string) =>
            `.${name}${size.key}, .${name}-children${size.key}>*{ ${rules} }\n`;

        for (const [name, value] of [
            ['row', 'row'],
            ['col', 'column'],
            ['row-reverse', 'row-reverse'],
            ['col-reverse', 'column-reverse'],
        ]) {
            size.result += utility(name, `display: flex; flex-direction: ${value};`);
        }

        size.result += utility('first', 'order: 1;');

        size.result += utility('last', 'order: -1;');

        size.result += utility('elastic', 'flex: 1 1 auto;');
        size.result += utility('stretch', 'flex: 1 1 stretch;');

        size.result += utility('grow', 'flex-grow: 1;');
        size.result += utility('grow-none', 'flex-grow: 0;');

        size.result += utility('shrink', 'flex-shrink: 1;');
        size.result += utility('shrink-none', 'flex-shrink: 0;');

        size.result += utility('wrap', 'flex-wrap: wrap;');
        size.result += utility('wrap-none', 'flex-wrap: nowrap;');

        size.result += utility('flex', 'display: flex;');
        size.result += utility('contain', 'overflow: hidden; text-overflow: ellipsis;');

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
                    size.result += utility(`${aj}-${sci}-${name}`, `${aj}-${sci}: ${value};`);
                }
            }
        }

        size.result += utility('between', 'justify-content: space-between;');

        size.result += utility('around', 'justify-content: space-around;');

        size.result += utility('evenly', 'justify-content: space-evenly;');

        size.result += utility('width-none', 'width: 0;');

        size.result += utility('width-auto', 'width: auto;');

        size.result += utility('width-stretch', 'width: stretch;');

        size.result += utility('width-fit', 'width: fit-content;');

        size.result += utility('height-none', 'height: 0;');

        size.result += utility('height-auto', 'height: auto;');

        size.result += utility('height-stretch', 'height: stretch;');

        size.result += utility('height-fit', 'height: fit-content;');

        size.result += utility('basis-none', 'flex-basis: 0;');

        size.result += utility('basis-auto', 'flex-basis: auto;');

        size.result += utility('basis-stretch', 'flex-basis: stretch;');

        size.result += utility('basis-fit', 'flex-basis: fit-content;');

        size.result += utility('margin-none', 'margin: 0;');

        size.result += utility('margin-auto', 'margin: auto;');

        size.result += utility('padding-none', 'padding: 0;');

        size.result += utility('padding-auto', 'padding: auto;');

        size.result += utility('margin', 'margin: 0.25rem;');

        size.result += utility('padding', 'padding: 0.25rem;');

        for (let i = 0; i < units.length; i++) {
            const unit = units[i];
            const fontScale = units.length / (units.length / 2);
            const fontAdjusted = unit / fontScale < 0.9 ? 0.9 : unit / fontScale;

            size.result += utility(`font-${unit}`, `font-size: ${fontAdjusted}rem;`);

            size.result += utility(`margin-${unit}`, `margin: ${unit / units.length}rem;`);

            size.result += utility(`padding-${unit}`, `padding: ${unit / units.length}rem;`);

            size.result += utility(`width-${unit}`, `width: ${unit * (100 / units.length)}%;`);

            size.result += utility(`height-${unit}`, `height: ${unit * (100 / units.length)}%;`);

            size.result += utility(`basis-${unit}`, `flex-basis: ${unit * (100 / units.length)}%;`);
        }

        size.result += size.close;
        result += size.result;
    }

    await writeFile('source/layout.css', result);
};
