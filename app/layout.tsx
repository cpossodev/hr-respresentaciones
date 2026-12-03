import "./globals.css";


// Import Component
import {MenuProvider} from "../providers/menuProvider";
import MainMenu from "./components/mainMenu/mainMenu";
import Footer from "./components/footer/footer";
import PanelMainMenuMobile from "./components/mainMenu/panelMainMenuMobile";

import { defaultSEO } from "../lib/seo";


export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="es">

      <head>
        <title>{defaultSEO.title}</title>

        <meta 
          property="og:title" 
          content={defaultSEO.title} />

        
        <meta
          property="og:description"
          content={defaultSEO.description}
        />

        <meta 
          name="description" 
          content={defaultSEO.description} />
        
        <meta 
          property="og:type" 
          content={defaultSEO.openGraph.type} />
        
        <meta 
          property="og:locale" 
          content={defaultSEO.openGraph.locale} />

        <meta 
          property="og:url" 
          content={defaultSEO.openGraph.url} 
        />

        <meta 
          property="og:site_name" 
          content={defaultSEO.openGraph.site_name} />

        <meta
          property="og:image"
          content={defaultSEO.openGraph.images[0].url}
        />

        <meta
          property="og:image:width"
          content={String(defaultSEO.openGraph.images[0].width)}
        />

        <meta
          property="og:image:height"
          content={String(defaultSEO.openGraph.images[0].height)}
        />

        <meta
          property="og:image:alt"
          content={defaultSEO.openGraph.images[0].alt}
        />

        <meta 
          name="twitter:card" 
          content={defaultSEO.twitter.cardType} 
          />
      

        <meta 
          name="twitter:site" 
          content={defaultSEO.twitter.site} />
      

        <meta 
          name="twitter:creator" 
          content={defaultSEO.twitter.handle} />


        <meta 
          name="twitter:title" 
          content={defaultSEO.title} />


        <meta
          name="twitter:description"
          content={defaultSEO.description}
        />

        <meta
          name="twitter:image"
          content={defaultSEO.openGraph.images[0].url}
        />


        <meta
          name="keywords"
          content="
          equipos científicos Ecuador,
          equipos de laboratorio Ecuador,
          instrumentos de medición,
          reactivos para laboratorio,
          consumibles de precisión,
          metrología industrial,
          bioseguridad hospitalaria,
          material didáctico científico,
          Macherey-Nagel Ecuador,
          Boeco Ecuador,
          Apera Ecuador,
          HR Representaciones
          "
        />


        <meta
          name="robots"
          content="index, follow"
        />


      <meta
        name="author"
        content="HR Representaciones"
      />


        <link rel="canonical" href={defaultSEO.openGraph.url}/>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Manrope:wght@200..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Outfit:wght@100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"></link>
        
      </head>

        <body>

            <MenuProvider>
              <MainMenu />
              <PanelMainMenuMobile />
              {children}
              <Footer />
           </MenuProvider>

        </body>

    </html>
  );
}
