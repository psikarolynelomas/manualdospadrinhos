import { assets, madrinhaSwatches, padrinhoSwatches } from './data/content'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Welcome } from './components/sections/Welcome'
import { DressCode } from './components/sections/DressCode'
import { Schedule } from './components/sections/Schedule'
import { Faq } from './components/sections/Faq'
import { Thanks } from './components/sections/Thanks'
import { Footer } from './components/sections/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Welcome />

        <DressCode
          id="madrinhas"
          eyebrow="Para elas"
          title="Querida Madrinha"
          panelLabel="Vestido · tons de marrom"
          intro={
            <>
              A cor escolhida para o seu vestido é o{' '}
              <strong className="font-medium text-cocoa">marrom</strong> — em
              qualquer um dos tons da cartela abaixo. Pedimos, com muito
              carinho, que ele seja:
            </>
          }
          items={[
            'Longo',
            'Sem estampas',
            'No modelo em que você se sinta bonita e confortável',
          ]}
          swatches={madrinhaSwatches}
          swatchCaption="Qualquer tom dentro desta cartela será perfeito."
          image={assets.trajeMadrinhas}
          imageAlt="Referência: madrinhas com vestidos longos em tons de marrom"
        />

        <DressCode
          id="padrinhos"
          tone="alt"
          reverse
          eyebrow="Para eles"
          title="Querido Padrinho"
          panelLabel="Traje · bege & marrom"
          intro="Queremos que você se sinta elegante e confortável. Por isso, pedimos com muito carinho:"
          items={[
            <>
              Terno <strong className="font-medium text-cocoa">bege</strong>
            </>,
            <>
              Camisa <strong className="font-medium text-cocoa">branca</strong>
            </>,
            <>
              Sapato <strong className="font-medium text-cocoa">marrom</strong>
            </>,
          ]}
          swatches={padrinhoSwatches}
          image={assets.trajePadrinhos}
          imageAlt="Referência: padrinhos com terno bege, camisa branca e sapato marrom"
        />

        <Schedule />
        <Faq />
        <Thanks />
      </main>
      <Footer />
    </>
  )
}
