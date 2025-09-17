"use client";
import { scroller, Element, Events } from "react-scroll";
import { Tabs, rem } from "@mantine/core";
import {
  IconPhoto,
  IconMessageCircle,
  IconSettings,
  IconNews,
  IconNewSection,
  IconNewsOff,
  IconQuestionMark,
  IconMoneybag,
  IconFireExtinguisher,
  IconFireHydrant,
  IconFlame,
} from "@tabler/icons-react";
import { useState, useEffect, useRef } from "react";

export default function NavBarLinks() {
  const [activeTab, setActiveTab] = useState("Featured");

  function scrollToElement(elementId: string, offset: number = -80) {
    scroller.scrollTo(elementId, {
      duration: 800,
      delay: 0,
      smooth: "easeInOutQuart",
      offset: offset,
    });
  }


  //Este churro de código se encarga de seleccionar como tab activa la sección que mayor % renderizado tenga en
  //en la pantalla.
  useEffect(() => {
    const sections = ['Featured', 'About', 'Faq', 'Pricing', 'News'];
    const elements = sections.map(section => document.getElementById(section)).filter(Boolean);

    const handleScroll = () => {
      let maxVisiblePercentage = 0;
      let maxVisibleElement = null;

      for (let element of elements) {
        if (element) {
          const rect = element.getBoundingClientRect();
          const windowHeight = (window.innerHeight || document.documentElement.clientHeight);
          const visibleHeight = Math.max(0, Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0));
          const visiblePercentage = (visibleHeight / rect.height) * 100;

          if (visiblePercentage > maxVisiblePercentage) {
            maxVisiblePercentage = visiblePercentage;
            maxVisibleElement = element;
          }
        }
      }

      if (maxVisibleElement) {
        setActiveTab(maxVisibleElement.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);



  const iconStyle = { width: rem(12), height: rem(25) };
  return (
    <Tabs color="red" radius="xl" defaultValue="Featured" value={activeTab}>
      <Tabs.List>
        <Tabs.Tab
          onClick={() => scrollToElement("Featured", -150)}
          value="Featured"
          leftSection={<IconFlame style={iconStyle} />}
        >
          Featured
        </Tabs.Tab>
        <Tabs.Tab
          onClick={() => scrollToElement("About")}
          value="About"
          leftSection={<IconMessageCircle style={iconStyle} />}
        >
          About
        </Tabs.Tab>
        <Tabs.Tab
          onClick={() => scrollToElement("Faq")}
          value="Faq"
          leftSection={<IconSettings style={iconStyle} />}
        >
          FAQ
        </Tabs.Tab>

        <Tabs.Tab
          onClick={() => scrollToElement("Pricing")}
          value="Pricing"
          leftSection={<IconMoneybag style={iconStyle} />}
        >
          Pricing
        </Tabs.Tab>

        <Tabs.Tab
          onClick={() => scrollToElement("News")}
          value="News"
          leftSection={<IconNewsOff style={iconStyle} />}
        >
          News
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
}
