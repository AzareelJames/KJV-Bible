async function getData(){
    try{
        const res = await fetch(`data.json`);
        const data = await res.json();

        return data;
    } catch(E){
        alert(`Failed to get Data, Error occured:\n ${E}`);
        throw new Error(`Failed to get Data! Reason: ${E}`);
    }
}

const result = document.createElement(`h1`);
result.innerText = `...`;
document.body.appendChild(result);

async function getVerse(){
    result.innerText = `Loading...`;
    const data = await getData();
    let BibleCurrentAPI = 
    String(data[`Bible Current API`]);
    const ver = data[`version`];

    const Book = 
    document.getElementById(`Book`).value;

    const Chapter = 
    document.getElementById(`Chapter`).value;

    const Verse = 
    document.getElementById(`Verse`).value;

    BibleCurrentAPI = 
    BibleCurrentAPI.replace(`[B]`, Book)
    .replace(`[C]`, Chapter)
    .replace(`[V]`, Verse)
    .replace(`[T]`, ver);

    try{
        const res = await fetch(BibleCurrentAPI);
        const data = await res.json();

        result.innerText = `${data[`reference`]}\n${data[`text`]}`;
    } catch (E){
        result.innerText = 
        `Something Went Wrong, Please check the console`;

        console.error(`Caught Error: ${E}`);
    }
}

document.addEventListener(`mouseenter`, () => {
    document.body.style.animation = `changeToBlue 0.5s forwards`;
});

document.addEventListener(`mouseleave`, () => {
    document.body.style.animation = `changeToGray 0.5s forwards`;
});