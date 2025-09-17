"use client"
import "./_FeedCard.css"
import {useState} from "react"
import Image from "next/image"

interface CardInfo{
    title: string,
    text: string,
    img: string,
    linkText: string,
    link: string
}

export default function FeedCard( {cardInfoProp}: {cardInfoProp: CardInfo }){

    const [cardInfo, setCardInfo] = useState<CardInfo>(cardInfoProp)

    return(
        <div className="feed-card">
            <div className="feed-cart-text-container">
                <h1>{cardInfo.title}</h1>
                <p>{cardInfo.text}</p>
                <a target="_blank" href={cardInfo.link}>{cardInfo.linkText}</a>
            </div>
            {/*<img src={cardInfo.img}/>*/}


            <Image src={cardInfo.img}  width={180} height={110} alt="Pixel tent"/>
        </div>
    )
}