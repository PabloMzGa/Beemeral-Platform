"use client";
import { Beechito } from "@/app/_components/SVG/Beechito";
import Eyes from "@/app/_components/SVG/Eyes";
import { SimpleGrid } from '@mantine/core';


import Hero from "../_components/HomeContent/Hero";
import Sidebar from "../_components/Sidebar/Sidebar";
import NavBar from "../_components/NavBar/NavBar";
import News from "../_components/News";
import { Card, Image, Text, Badge, Button, Group } from '@mantine/core';
import Entry1 from "./NewsContent/Entry1";
import Entry2 from "./NewsContent/Entry2";


export default function Home() {

  return (
 <div>
   <div style={{display:"flex", justifyContent:"center"}}>
    <div style={{width:"75%"}}>
      <h1>News</h1>
      </div>
      </div>
 
 <div style={{display:"flex", justifyContent:"center"}}><div style={{width:"75%"}} >
    <SimpleGrid cols={2} spacing="lg" >
      <div><Entry2 /></div>
      <div><Entry1 /></div>
      <div><Entry1 /></div>
      <div><Entry1 /></div>
      <div><Entry1 /></div>
    </SimpleGrid>
    </div>
    </div>
    </div>
    
  );
}