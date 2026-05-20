
const Footer = () => {

  const lists= [
    {
      title: "Legal",
      links: [
        "Aviso legal",
        "Política de privacidad",
        "Condiciones de transporte"
      ]
    },
    {
      title: "Contactar",
      links: [
        "C. Luis Suárez Suárez, 95, 35018 Las Palmas de Gran Canaria, Las Palmas",
        "+34 649 225 377",
        "+34 928 88 22 21",
        "hello@example.com",
        "Trabaja con nosotros"
      ]
    },
    {
      title: "Comunidad",
      links: [
        "Instagram",
      ]
    },
  ]

  return (
    <div className="flex gap-8 p-10 rounded-t-3xl justify-between bg-stone-900">
      <div className="flex flex-col">
        <h2 className="text-[#E9C886] font-bold text-2xl text-left">ALMA’S STEPS</h2>
      </div>
      <div className="flex gap-8">
        {
          lists.map((list) => (
            <div className="flex flex-col items-start gap-4 max-w-md">
              <p className="font-semibold text-white">{list.title}</p>
              <ul className="flex flex-col items-start gap-2.5">
                {list.links.map((link, i) => (
                  <li className="text-left hover:text-white transition-all ease-in-out duration-500 cursor-pointer" key={i}>{link}</li>
                ))}
              </ul>
            </div>
            )
          )
        }
      </div>
    </div>
  )
}

export default Footer