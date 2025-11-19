let mySound;
let mySound1;
let mySound2;

function preload(){
    mySound = loadSound("assets/196255__lolamadeus__snoring-cat.wav")
    mySound1 = loadSound("assets/412016__skymary__cat-purring-and-meow.wav")
    mySound2 = loadSound("assets/529605__chalicewell__katzenmix.wav")
}

function keyPressed(){
    if (key === 'a'){
        mySound.play();
    } else if (key === 'b') {
        mySound1.play();
    } else if (key === 'c'){
        mySound2.play()
    }
    
}

function setup(){
    createCanvas(400,400);
}

function draw(){
    background(0);

}