import React, { use } from "react"
import { useState, useEffect } from "react"

export default function Main() {

    const [meme, setMeme] = React.useState({
        topText: "ONE DOES NOT SIMPLY",
        bottomText: "WALK INTO MORDOR",
        imageurl: "http://i.imgflip.com/1bij.jpg"
    })

    const [allMemes, setAllMemes] = useState([])
    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])  


    function getMemeImage() {
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const newMemeUrl = allMemes[randomNumber].url
        setMeme(prevMeme => ({
            ...prevMeme,
            imageurl: newMemeUrl
        }))
    }

    function handleChange(event) {
        const { value, name } = event.currentTarget
        setMeme(prevMeme => ({
            ...prevMeme,
            [name]: value
        }))
    }
    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        value={meme.topText}
                        onChange={handleChange}
                        name="topText"
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        value={meme.bottomText}
                        onChange={handleChange}
                        name="bottomText"
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageurl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}