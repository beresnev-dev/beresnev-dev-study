import { read } from 'fs';
import * as readline from 'readline';
import { moveMessagePortToContext } from 'worker_threads';

let currentJoy: number = 0;
let maxJoy: number = 0;

interface IValuesArr {
    value: number | undefined;
    index: number | undefined;
}

export async function main() {
    let arrayA: number[] = [];
    let minVasya = createEmptyValuesArr();
    let maxMasha = createEmptyValuesArr();

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const question = (query: string) => new Promise<string>((resolve) => rl.question(query, resolve));
    arrayA = (await question('a[]: ')).split(' ').map(f => Number(f.trim()));

    rl.close();

    countCurrentJoy(arrayA);

    for (let i = 0; i < arrayA.length; i++) {
        const item = arrayA[i];
        if (i % 2 === 0) {
            if (minVasya.value == undefined || minVasya.index == undefined) {
                minVasya = { value: item, index: i }
                continue;
            }
            if (item < minVasya.value) {
                minVasya = { value: item, index: i }
            }
        } else {
            if (maxMasha.value == undefined || maxMasha.index == undefined) {
                maxMasha = { value: item, index: i }
                continue;
            }
            if (item > maxMasha.value) {
                maxMasha = { value: item, index: i }
            }
        }
    }

    if (maxMasha.value !== undefined && maxMasha.index !== undefined &&
        minVasya.value !== undefined && minVasya.index !== undefined) {
        if (minVasya.value < maxMasha.value) {
            [arrayA[minVasya.index], arrayA[maxMasha.index]] = [arrayA[maxMasha.index], arrayA[minVasya.index]];
        }

        console.log(JSON.stringify(minVasya));
        console.log(JSON.stringify(maxMasha));
    }

    countCurrentJoy(arrayA);
    console.log(maxJoy);
}

export function countCurrentJoy(arr: number[]) {
    currentJoy = 0;
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
            currentJoy += arr[i];
        } else {
            currentJoy -= arr[i];
        }
    }

    if (currentJoy > maxJoy) {
        maxJoy = currentJoy;
    }
}

export function createEmptyValuesArr(): IValuesArr {
    return { value: undefined, index: undefined };
}

main();