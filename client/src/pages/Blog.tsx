import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Direitos do Consumidor: O que você precisa saber',
      date: '15 de Janeiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Conheça seus direitos como consumidor e como se proteger contra práticas abusivas e produtos defeituosos.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-3_1770310622000_na1fn_anVzdGljZS1hYnN0cmFjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTNfMTc3MDMxMDYyMjAwMF9uYTFmbl9hblZ6ZEdsalpTMWhZbk4wY21GamRBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Pq1NH1XapsSlEta4B8ZEwJZzIbI5cCxBLEVnhoGLjZ4zp-dJNaZXXafoBQXAdeah7qqHA~k9FzEvNLdDk-doO9z2M8scsWGvlWMrLtRmGL7oyDMMg8D1rvBZNtJSwlb2vVatECXlxEAvq4qu6ZX~lyk11aluiQEzi1SWflCzhhF-lrppKgwwrNb6fIawZPAyVKp2StDfpIEBYbSoAJBkVwngIKB2IUA6aglZ4xOi8zAb3IcGPMvJiJY0hJRho-wjfBW5nm991Q38XYnnyyfz6NEk5cgSrQVWryIY9RjAu-sLM-GX3tEWjGwEcBQNLXawh8Mf4BzQDCRA-bpJVZHm3A__'
    },
    {
      id: 2,
      title: 'Divórcio: Tudo o que você precisa saber',
      date: '10 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-4_1770310619000_na1fn_bGVnYWwtY29uc3VsdGF0aW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTRfMTc3MDMxMDYxOTAwMF9uYTFmbl9iR1ZuWVd3dFkyOXVjM1ZzZEdGMGFXOXUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Gk2O7QTaTe4WPKP6K8mnCHrWQVLOOXuOG-4taSh4WrUXpvvpao-10810I6K625yMmsHLs~L~qfo824nrJLnN0fWw7xycEc3RFDQ6Vd2HsKclBr6MnMVa7YJRvU0uLesq0XdmzcAZCoHPt5Avms4mXFOmgBpWPNZO3Xq2fi2r9~O1~TkPUtNLq2oG-3z3Hf1xvAxVcm5dezxfITVfF0chZKMXFbjLQhD21bOOubhbWrauZYQuq-hwEITgdP6AFlMwWkLZfVT9eOTwfEf~wxmESaLRwBhb7yUz7kR6gQEJnF-9kTOSwIS81woXwtEtGWt2Qgh8kXQ662q9iZGJhJ9pPw__'
    },
    {
      id: 3,
      title: 'Pensão Alimentícia: Direitos e Deveres',
      date: '12 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-3_1770310622000_na1fn_anVzdGljZS1hYnN0cmFjdA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTNfMTc3MDMxMDYyMjAwMF9uYTFmbl9hblZ6ZEdsalpTMWhZbk4wY21GamRBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Pq1NH1XapsSlEta4B8ZEwJZzIbI5cCxBLEVnhoGLjZ4zp-dJNaZXXafoBQXAdeah7qqHA~k9FzEvNLdDk-doO9z2M8scsWGvlWMrLtRmGL7oyDMMg8D1rvBZNtJSwlb2vVatECXlxEAvq4qu6ZX~lyk11aluiQEzi1SWflCzhhF-lrppKgwwrNb6fIawZPAyVKp2StDfpIEBYbSoAJBkVwngIKB2IUA6aglZ4xOi8zAb3IcGPMvJiJY0hJRho-wjfBW5nm991Q38XYnnyyfz6NEk5cgSrQVWryIY9RjAu-sLM-GX3tEWjGwEcBQNLXawh8Mf4BzQDCRA-bpJVZHm3A__'
    },
    {
      id: 4,
      title: 'Infrações de Trânsito: Como se defender',
      date: '05 de Janeiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Saiba como recorrer de infrações de trânsito e proteger seus direitos como motorista.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-1_1770310630000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTFfMTc3MDMxMDYzMDAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=F4na8-i27YmxfuT9YbPKxYoqWPpMKYyowhdqBR7y959YMaJ4yY5pQALNy9~9s1RQjtR~dov1WktApJgqN9H01bfWTIGxeoZxOihF7FE5tEw8I40FomynYs-rejhJArk6U-4ifNF1FbYhU1kcM1jMhMnv-ynT66YkAIlW85fzbHvrs8OeD5StmO2mulrmP5nL4QlSHpMc5M0vhur6SE8WxYzlvtWHeNvFM3saNw6s0cYYdUZJxQz4xNdGHiXRIlEBLw7OThsrg3cbsDgGVdlAarTWhVmd03OUxpJQwJ4~irE61nipnpXilVptk~YWcPzOnE2R-ORGqXeVt6ExaEcmeg__'
    },
    {
      id: 5,
      title: 'Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças',
      date: '15 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda os tipos de guarda, direitos e deveres dos pais, e como a lei protege os interesses das crianças.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/RDuscIyc4ixCpAIw2l9mhy-img-4_1770310619000_na1fn_bGVnYWwtY29uc3VsdGF0aW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1JEdXNjSXljNGl4Q3BBSXcybDltaHktaW1nLTRfMTc3MDMxMDYxOTAwMF9uYTFmbl9iR1ZuWVd3dFkyOXVjM1ZzZEdGMGFXOXUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Gk2O7QTaTe4WPKP6K8mnCHrWQVLOOXuOG-4taSh4WrUXpvvpao-10810I6K625yMmsHLs~L~qfo824nrJLnN0fWw7xycEc3RFDQ6Vd2HsKclBr6MnMVa7YJRvU0uLesq0XdmzcAZCoHPt5Avms4mXFOmgBpWPNZO3Xq2fi2r9~O1~TkPUtNLq2oG-3z3Hf1xvAxVcm5dezxfITVfF0chZKMXFbjLQhD21bOOubhbWrauZYQuq-hwEITgdP6AFlMwWkLZfVT9eOTwfEf~wxmESaLRwBhb7yUz7kR6gQEJnF-9kTOSwIS81woXwtEtGWt2Qgh8kXQ662q9iZGJhJ9pPw__'
    },
    {
      id: 6,
      title: 'Inteligência Artificial e Direitos do Consumidor: Proteção na Era Digital',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Como a lei protege o consumidor no uso de IA e quais são seus direitos em transações digitais.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/37A5JEd9JzqqqEIcufAMDy-img-1_1770566537000_na1fn_Y29uc3VtaWRvci1hcnRpY2xl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94LzM3QTVKRWQ5SnpxcXFFSWN1ZkFNRHktaW1nLTFfMTc3MDU2NjUzNzAwMF9uYTFmbl9ZMjl1YzNWdGFXUnZjaTFoY25ScFkyeGwucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=lS25RcPn7bAQtdbNfOnyW4LA-WjsbI0ZHFiAMK1HkBHT8Ra1eMLiqBPV2n7dRCO7Po9HeJGjs5Vxw3ILVEcnU-ZkbPhYqew-8HuabzHAQ6K-FqLc1WMIimFBY5BsrzTFiyhHfXWiZHiKluL6OItT-~Xiu5JYs8Nb9J2oxaFEnyQ781CAGBBz8SJhz82ROP~DriQw-ZHztCLhmDKQhfgzuZhLW7EMmXm-qNeIzcszYJFC1GRqTcM1Fnfi-Z-u8Sd1R12K~Iagx-3KeXYtVLIEQPfFb2zs8Q3iZPmOedMHiKxWfI64pNfK-sF789ka~8Wlk4Mwaw8Fn4~V2pfpMrLq6w__'
    },
    {
      id: 7,
      title: 'Multas de Trânsito: Como Recorrer e Proteger Seus Direitos',
      date: '8 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Guia completo sobre infrações de trânsito, direitos do motorista e estratégias para contestar multas.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/37A5JEd9JzqqqEIcufAMDy-img-2_1770566531000_na1fn_dHJhbnNpdG8tYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94LzM3QTVKRWQ5SnpxcXFFSWN1ZkFNRHktaW1nLTJfMTc3MDU2NjUzMTAwMF9uYTFmbl9kSEpoYm5OcGRHOHRZWEowYVdOc1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=r5RYGOPa1KKeAJ5fZE5-ptsbGsRdM~kPP9v6bInq72F6MqujT3MaThh7uYeN51ewnq2nrtNegF07beaqKvwsKNNBDpvriP8x3rn4ZqjopAWzSW4DKGN3E1OkZJxtF~xVFwaA9pzhQuSrToc93IOgCtEB-qMXr68aHGhdJUpqUvfSzNaPzo~ebjtUV03oxc55G87V~WGDw2trQnkOHcZogH3gV8Ok3UxMjhldFLHYqOIEtb8YO39l~eoED5SCu62LL1n5pi4GCql~D6ZpdqxB7b1guQl5d1yAnAJ0YcPTzm28ryj8AduoMPCMqBSlQgJz5GKEJnK4i7VlTWjDnzrTtw__'
    },
    {
      id: 8,
      title: 'Direito Preventivo: A Importância de se Precaver Juridicamente',
      date: '8 de Fevereiro de 2026',
      category: 'Direito Preventivo',
      excerpt: 'Entenda por que antecipar problemas jurídicos é mais eficaz e econômico do que lidar com conflitos já instalados.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-2_1770574697000_na1fn_cHJldmVudGl2by1sYXctYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80'
    },
    {
      id: 9,
      title: 'Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-3_1770574703000_na1fn_ZnJhdWRlLWRpZ2l0YWwtYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80'
    },
    {
      id: 10,
      title: 'Superendividamento: Repactuação de Dívidas e Proteção Judicial',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda seus direitos quando endividado e como o Judiciário protege consumidores em situação de superendividamento.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/MhIUQNieXLZY0lFTeF48Jr-img-4_1770574700000_na1fn_c3VwZXJlbmRpdmlkYW1lbnRvLWFydGljbGU.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80'
    },
    {
      id: 11,
      title: 'Infrações de Trânsito: Como se Defender',
      date: '8 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Conheça seus direitos como motorista e saiba como recorrer adequadamente de infrações de trânsito.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/37A5JEd9JzqqqEIcufAMDy-img-2_1770566531000_na1fn_dHJhbnNpdG8tYXJ0aWNsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80'
    },
    {
      id: 12,
      title: 'Direitos do Consumidor: O que você precisa saber',
      date: '15 de Janeiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/NvpQS8bUhHRbflYNQ4bI3D-img-1_1770575910000_na1fn_Y29uc3VtaWRvci1ub3ZvLnBuZw__?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Blog' }
      ]} />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Blog Jurídico</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Artigos informativos e educativos sobre direito e questões jurídicas
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.id} className="card-depth overflow-hidden flex flex-col">
                {/* Image */}
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Category */}
                  <span className="inline-block text-xs font-semibold text-[#5b9bd5] bg-blue-50 px-3 py-1 rounded-full mb-3 w-fit">
                    {article.category}
                  </span>

                  {/* Date */}
                  <p className="text-sm text-gray-500 mb-3">
                    {article.date}
                  </p>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-[#1a2847] mb-3 leading-tight">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    {article.excerpt}
                  </p>

                  {/* Read More Link */}
                  {article.id === 2 ? (
                    <Link href="/blog/divorcio" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 3 ? (
                    <Link href="/blog/pensao-alimenticia" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 5 ? (
                    <Link href="/blog/guarda" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 6 ? (
                    <Link href="/blog/consumidor" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 7 ? (
                    <Link href="/blog/transito" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 8 ? (
                    <Link href="/blog/preventivo" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 9 ? (
                    <Link href="/blog/fraude" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 10 ? (
                    <Link href="/blog/superendividamento" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 11 ? (
                    <Link href="/blog/transito-defesa" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : article.id === 12 ? (
                    <Link href="/blog/direitos-consumidor" className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <button className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm flex items-center gap-2 transition-colors">
                      Leia Mais
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-outline">
              Carregar Mais Artigos
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-gradient-to-r from-[#1a2847] to-[#3d5a80] text-white">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Tem uma Dúvida?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e esclareça suas questões jurídicas
          </p>
          <Link href="/contato" className="btn-secondary inline-flex items-center gap-2">
            Agendar Consulta
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
