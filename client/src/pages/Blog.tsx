import { Link } from 'wouter';
import Breadcrumb from '@/components/Breadcrumb';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Superendividamento: Repactuação de Dívidas e Proteção Judicial',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda seus direitos quando endividado e como o Judiciário protege consumidores em situação de superendividamento.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/mVN8jhxUZpOtafbkCs7q3h-img-1_1770602847000_na1fn_YmxvZy1zdXBlcmVuZGl2YWRhbWVudG8tZml4ZWQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L21WTjhqaHhVWnBPdGFmYmtDczdxM2gtaW1nLTFfMTc3MDYwMjg0NzAwMF9uYTFmbl9ZbXh2WnkxemRYQmxjbVZ1WkdsMmFXUmhiV1Z1ZEc4dFptbDRaV1EucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aDV2EFR5zTMs9AN0wEmnnAtJNHiXHQIGFQg7Cyuii3N3BRvKzjmsQxl3hI17pk5q4UnJxpo9NTHaPoF75wkmkbfNS4Wkwj5VemkYHKhcBU9Uh6VSPXqBQuqjt91N4nxd-K6U2kIHCbQtZNiO0kZGXKe1HriOJNFRvDxfDLfVAYDX83L5HzpJflJrXjOtOO6eohxqIorSt2V6g6DhhP5LEGA-o6a9J9pxFfkn-jQ~ybHj-QUegJFp7m14582mZFBLdZQXCRe08OBfwtyX8zoSjPh59mRyEe-fsCpYpZ7zm9oYBzfCShPYD1Xzy1kazLxvR6X5R2WQOrqWphhedgZ8fw__',
      link: '/blog/superendividamento-novo'
    },
    {
      id: 2,
      title: 'Divórcio: Tudo o que você precisa saber',
      date: '10 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Guia completo sobre divórcio consensual e litigioso, partilha de bens e direitos dos filhos.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/QihhnXpsiVdS3BomnZBOex-img-2_1770600968000_na1fn_YmxvZy1kaXZvcmNpbw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1FpaGhuWHBzaVZkUzNCb21uWkJPZXgtaW1nLTJfMTc3MDYwMDk2ODAwMF9uYTFmbl9ZbXh2Wnkxa2FYWnZjbU5wYncucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kQ5ocLSaJ~RN~emfa3hiteA8wN9PHtx5Pe-yZWEVVe1SJBpTt-S8C8tNjBteYkIWM4kyGy4o35Kr7NnL74auIKkKp3qn24tnVAKk1Fv309bZ1xwWDyeFzoHeYWtDkf2A1hn6hP8pBNh0BF74M9qeuBYq1Scp8d4Bz~la~S9YPREzf5uXoQZK9PH2M9DDk7ACiwMxSQ9ttybZchVfO1~pCT-mw31i7o3E1RohUrDOZxIA9F7xN3uWvND~MpAKUdqSCuhm8V1J0HxE5KO5UpxSxzvt2-KYBu4YzQaYkaKhmAA2dPilZU45odF0fyCEJsVbSICS5qa39CHy-IwwaQjIsA__',
      link: '/blog/divorcio-novo'
    },
    {
      id: 3,
      title: 'Pensão Alimentícia: Direitos e Deveres',
      date: '12 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda como funciona a pensão alimentícia, quem tem direito e como calcular o valor justo.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/QihhnXpsiVdS3BomnZBOex-img-3_1770600956000_na1fn_YmxvZy1wZW5zYW8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1FpaGhuWHBzaVZkUzNCb21uWkJPZXgtaW1nLTNfMTc3MDYwMDk1NjAwMF9uYTFmbl9ZbXh2Wnkxd1pXNXpZVzgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=jyt2sdyNmZ1VOglBvHKrQyo3lrVD-heEX-ha2WGErygxXVnW8IL9VJeWR0pHG4FuKWaHC52Ucw8nglefY~oC~e-fk9EXFA0EWW~v53ggNYd2GcpUrrprZa0jgrIXwO~Cw5ZukQ625S~qd2eEhpNZHM3cOFkOumZLCqF3DIqXeXNADgm4vB~WSthM~pk27xPFXxNbqRiRiGIcMmypzNsdmALrqqhFt7e8vS11CmBcBETIO2Nn34VmkKAy2X2b3ekCmZCPAJtEpZhqSOaXV6H-p-s0Y44gm~tkJsAVfuzLqEK03VjHMGrzVQkD51oMDhr8VtHV4YlD-~m2Onmvgrr91w__',
      link: '/blog/pensao-alimenticia-novo'
    },
    {
      id: 4,
      title: 'Infrações de Trânsito: Como se defender',
      date: '05 de Janeiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Saiba como recorrer de infrações de trânsito e proteger seus direitos como motorista.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/QihhnXpsiVdS3BomnZBOex-img-4_1770600984000_na1fn_YmxvZy10cmFuc2l0bw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1FpaGhuWHBzaVZkUzNCb21uWkJPZXgtaW1nLTRfMTc3MDYwMDk4NDAwMF9uYTFmbl9ZbXh2WnkxMGNtRnVjMmwwYncucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=nsGnJ8x65anunMf~7BDKLtf8msDX~1Y1hQW5loCnfdgwnOX95rcWboMKa~zVVbyxlwZNlgycPNrA1jB9xVsfXDdf1hNIHZZwK2EZLs1bwun3mRLs99bfVu1lUqtmSi-Jy6ASzD4lwQwNV8Lfo14F6fviYDdSvkZdrs7oQFuW6HGj4HWr~KbCQEul8zQhohit~DbzXGvw-s939E40XByFTOCIuQhd~UvyjlEUd7TzlFAJha0vQfhSxKMABGCA4iWqw1g6-ub~EZFAHCmllwaURsQJubwVpU1lrGVGz7u-9f~UQcPTKN1yCmOjgv3fY-W9zNgrGqdKBS6WkpMsWuPcaw__',
      link: '/blog/transito-defesa'
    },
    {
      id: 5,
      title: 'Guarda de Filhos: Compartilhada, Unilateral e suas Diferenças',
      date: '15 de Janeiro de 2026',
      category: 'Direito de Família',
      excerpt: 'Entenda os tipos de guarda, direitos e deveres dos pais, e como a lei protege os interesses das crianças.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/QihhnXpsiVdS3BomnZBOex-img-5_1770600981000_na1fn_YmxvZy1ndWFyZGE.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L1FpaGhuWHBzaVZkUzNCb21uWkJPZXgtaW1nLTVfMTc3MDYwMDk4MTAwMF9uYTFmbl9ZbXh2WnkxbmRXRnlaR0UucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fzFuB7-M4AlPQnqeEY8KZosZQ3xTK5QFSbX3-32oPHrlUeUNlaVi7pkjznOJrTR1MEulbxfL53rSuKrVFpzb3m5E7yYbRzt3mM85qCiYTNVQtnZYxDI0-TUiqEkpL6IF06LiTlWDkqD-hwjQgjEIBDBCIN6GLykI~U8mH5oyNXm3IIOLFjERJVlPTMeiur22hrjFEJHlToH9~q6XCyG0GIokQ2V-kTGN69anwJqLZV95sE0eEHMLRJmXUiKHS4l6HOA0PGRV0tKl2wDwTKZ0RJk3INVx4PdK1MBFgtn4pxxQ~rRaY~85mJ0FjgraS3Zg8UDd8Yw40DSakMidkrWXBQ__',
      link: '/blog/guarda'
    },
    {
      id: 6,
      title: 'Inteligência Artificial e Direitos do Consumidor: Proteção na Era Digital',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Como a lei protege o consumidor no uso de IA e quais são seus direitos em transações digitais.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/xp7djkfFDtz4XWtyB2u61L-img-1_1770601034000_na1fn_YmxvZy1pYS1jb25zdW1pZG9y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L3hwN2Rqa2ZGRHR6NFhXdHlCMnU2MUwtaW1nLTFfMTc3MDYwMTAzNDAwMF9uYTFmbl9ZbXh2WnkxcFlTMWpiMjV6ZFcxcFpHOXkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fvDDtfcjQKnSNQc1F07ikNLKLxGptav9Y8FpT7Or39TbusmW81A-JnTCRoVhgKgg-jntVJhYIOTZ8PuE1dAKq0fYkrPFmsvqGSQ-GS7hyqsEnZcADPSdh7csDB5KZgqdKz-35xWSO4krOeJXDmvWyJ~XFLi1kKXT-RN-Z8cST4Kpn-RzO7XqTZ1diAGpqDeB4wuQ8jusEGirL53NQjOmWH-fsHmi8-~CREYPzMxBAEX-5MM6DjVgL0cVhi1LW7h0W-oZ3MNL7iOm-ff55Hirjn3n8jc8SOSTp38qTSvKdz-xXstf6d3nSPuU~ge8EVjbadcHVoGATJWELcqrPDdbmA__',
      link: '/blog/consumidor'
    },
    {
      id: 7,
      title: 'Multas de Trânsito: Como Recorrer e Proteger Seus Direitos',
      date: '8 de Fevereiro de 2026',
      category: 'Direito de Trânsito',
      excerpt: 'Guia completo sobre infrações de trânsito, direitos do motorista e estratégias para contestar multas.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/xp7djkfFDtz4XWtyB2u61L-img-2_1770601036000_na1fn_YmxvZy1tdWx0YXMtdHJhbnNpdG8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L3hwN2Rqa2ZGRHR6NFhXdHlCMnU2MUwtaW1nLTJfMTc3MDYwMTAzNjAwMF9uYTFmbl9ZbXh2WnkxdGRXeDBZWE10ZEhKaGJuTnBkRzgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=IItUbUxX4ihjtgvPqjCbhCwshcMcD6Oxtah3MpXS5vZP~d0wYZVoh6iI9k2Mc7bNlWa89qowTe7skBS2xsYpmNrysn6l6SeWSykdSsbHB0a1AgJf84-jhQcUzPRX0s7MKjEQg7MFpSzFKWqVLYf9sqKIHasBiRb1UNKPWBVOlTOGdulfpDA4izQIHSqe5CJYcdr~FE8LhilF3BII5x4U9WZwOG01PbiDkqJL7ESOQ2lUcQGgV2KfOj1H0GD1TqUJIsijPkKCUXTtDQD0sFqsNqFzdU6zD-8X~Ft88GeSENuGmtc126VcR4B1MyNlO~IDfsFYgejnbRP0kQytV89VoQ__',
      link: '/blog/transito'
    },
    {
      id: 8,
      title: 'Direito Preventivo: A Importância de se Precaver Juridicamente',
      date: '8 de Fevereiro de 2026',
      category: 'Direito Preventivo',
      excerpt: 'Entenda por que antecipar problemas jurídicos é mais eficaz e econômico do que lidar com conflitos já instalados.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/xp7djkfFDtz4XWtyB2u61L-img-3_1770601034000_na1fn_YmxvZy1wcmV2ZW50aXZv.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L3hwN2Rqa2ZGRHR6NFhXdHlCMnU2MUwtaW1nLTNfMTc3MDYwMTAzNDAwMF9uYTFmbl9ZbXh2Wnkxd2NtVjJaVzUwYVhadi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=viOY5jBr~z0gwUlqn782cRxAtlFwPhpdPFh1wyKcRgAzgOGZ4vP26sM4Ih~CXBIQjJPoqkB8oRdnttbvArfcmi2hnyA3igoPb0EPTHOmI23nxMmaWcSrVXuHRuYMzEWtVJb-Zxo9V6MSMr2Fc5VTcOMkSokcs3lW1aTyBfUOzhEeF62xZRwPCmeRRkAIhLcCsuEVd7j93G1eew97TnNjuEraij7QLjhTPy0sSivMGqOJMtjzkfvXtVwXTkGFWg9G8kRxz-4aillweh-IxOlwcXuzr6xDlsEEMtfrescw0aiZN8lTc8Ojq33CnL8RRIedwYU54GsMa3nUnMKFAyx6DQ__',
      link: '/blog/preventivo'
    },
    {
      id: 9,
      title: 'Golpes Digitais e Fraudes Bancárias: Seus Direitos e Proteção',
      date: '8 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda a responsabilidade dos bancos, seus direitos como consumidor e como se proteger de fraudes.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/xp7djkfFDtz4XWtyB2u61L-img-4_1770601032000_na1fn_YmxvZy1nb2xwZXMtZGlnaXRhaXM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L3hwN2Rqa2ZGRHR6NFhXdHlCMnU2MUwtaW1nLTRfMTc3MDYwMTAzMjAwMF9uYTFmbl9ZbXh2WnkxbmIyeHdaWE10WkdsbmFYUmhhWE0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=EJf0g-WCPcMWacx~myoNqraqEYQJho1H-AtC7eQF0TgZ-K0Ex2C1WhivdIMiS3rB~Y1qRATgnC0lYq5WnJ89-ew3rnWmQzCmFHoJScji6UHxop2l~btIggW4w0fHcazwMI6QxFlJnbvcLBwCyx9CZjSGPbQHBDZrUCQ6QqJBOJQYWj1-bDZuIEoMrX860sE95r1zSOasWG8795jw7nvumhRG1gQ4f3B32SRetKqLGJz0~Onp8c8iH3sHyYBCA2~Oh-0QMwTszpjtN-6C-kHPy18IlLz-qBT06UgzcvHNL4u4Wmqi7nfthnQFjwoqtjgUCJ7ACDjkYGoBUm3K~G0C3Q__',
      link: '/blog/golpes-digitais'
    },
    {
      id: 10,
      title: 'Direitos do Consumidor: O que você precisa saber',
      date: '15 de Janeiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Conheça seus direitos fundamentais como consumidor e saiba como se proteger contra práticas abusivas.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/xp7djkfFDtz4XWtyB2u61L-img-5_1770601036000_na1fn_YmxvZy1kaXJlaXRvcy1jb25zdW1pZG9y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94L3hwN2Rqa2ZGRHR6NFhXdHlCMnU2MUwtaW1nLTVfMTc3MDYwMTAzNjAwMF9uYTFmbl9ZbXh2Wnkxa2FYSmxhWFJ2Y3kxamIyNXpkVzFwWkc5eS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XWz-dqC5a46qRC2u-Sf4lk3llsrWkCYorZXFMLZgZQtuG3k4lRLjcnMVBZoQEjX7e-L-RYtF2FxeyJLaP9ENoqz7vNKtgVNhPF1xZCYiBhofyVt9GMuruutI2NY5dOr~da0kkRlNd30GzsKJZZmNBq3~NUGDdj0wfUoh0l2dviH40p8wDfRl8Ycx0aC6XaSvPxDJ6fqk-Zkhdz9MYHvkA~okf40WBhmyBXUWjP6AQn0Jah6y~yc-kSUG7YuyXfR9716D-EhZWFXykaTMlRWXKz4zgF6pGknLr~ewQD-gh~PMC7QuFs-I7ZJo3cDOFmLVUAEv7LB4O7cks23XoWRHlQ__',
      link: '/blog/direitos-consumidor'
    },
    {
      id: 11,
      title: 'Plano de Saúde Não Pode Negar Internação Mesmo Durante a Carência',
      date: '9 de Fevereiro de 2026',
      category: 'Direito do Consumidor',
      excerpt: 'Entenda seus direitos quando o plano nega internação em emergência e como a lei o protege.',
      image: 'https://private-us-east-1.manuscdn.com/sessionFile/n81NUVShyXVr4y1hLbx9qp/sandbox/5NzYrpc0ntNmwVXaM9kdnt-img-1_1770602920000_na1fn_YmxvZy1wbGFuby1zYXVkZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbjgxTlVWU2h5WFZyNHkxaExieDlxcC9zYW5kYm94LzVOellycGMwbnRObXdWWGFNOWtkbnQtaW1nLTFfMTc3MDYwMjkyMDAwMF9uYTFmbl9ZbXh2Wnkxd2JHRnVieTF6WVhWa1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rvbd3kFZjrCoWk3AFR~f43~NXL0tPTXtY0K7gxu70j2wgpcNwMFKfo9kS4J6BAibzOkJcjUb9V-yAGRKinItIVMf8bYI~ggNoT3cNfXdIpv~C7B2~-A2ta~a9yUTr6ggHEJDPOmR-hYSnVOV4d~fmaBWztCV4xBMf6Z~zO9cqQSvTwaJvYi9LkP8SjzNy~2apqdHqZ~eTFopabCfsfdb5EK4Zb-Vxh35sjph~j6EC8XgNSDtN93OJivLlU4KVDwJoyBHPl0kLUNplWpZPOuirMbOpL3eN56kgqMKuXV4bUWBVCvSi4JFR30gfseMFQ~z0UhfeH3nTAopBSK~m2ziiw__',
      link: '/blog/plano-saude'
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

                  {/* Link */}
                  <Link href={article.link} className="text-[#5b9bd5] font-semibold hover:text-[#3d7ab5] transition-colors inline-flex items-center gap-2">
                    Leia Mais →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
