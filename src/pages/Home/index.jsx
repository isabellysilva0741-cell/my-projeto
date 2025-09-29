import { Navbar } from "../../components/Navbar";

import { Hello } from "../../components/Hello"
import { Card } from "../../components/Card"
import { useState } from "react"
import { TextField } from "../../components/TextField"


export const HomePages = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const CARDS = [
    {
      id: 0,
      title: "Card A",
      description: "Ola eu sou o filho do Card A 😁"
    },
    {
      id: 1,
      title: "Card B",
      description: "Ola eu sou o filho do Card B 😊"
    },
    {
      id: 2,
      title: "Card C",
      description: "Ola eu sou o filho do Card C 😎"
    }
  ]
  const handleSubmit = event => {
    event.preventDefault()

    console.log({ name, email, password })
  }


  const inc = () => setCount(c => c + 1)

  return (
    <main className="min-h-dvh grid place-items-center bg-[#e1baf7d0]"> 
    <Navbar/>
      <h1 className="text-3xl font-bold text-slate-700">
        Hello Visitante 
      </h1>

      <div className="container mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map(item => (
          <Card key={item.id} title={item.title}>
            <p>{item.description}</p>
          </Card>
        ))
        }

      </div>

      <a href="#" className="inline-block px-4 py-2 rounded-lg border  hover:bg-slate-500 focus:ring-2 focus:ring-blue-500 transition-all">Link com foco</a>

      <Hello name="isa" />

      <button onClick={inc} className="bg-slate-600 animate-bounce text-neutral-50 px-4 py-2 rounded-2xl cursor-pointer">
        Count: {count}
      </button>

      <form onSubmit={handleSubmit}>
        <TextField
          id="name"
          name="fullName"
          label="Nome completo"
          type="text"
          value={name}
          onChange={event => setName(event.target.value)}
        />

        <TextField
          id="Email"
          name="email"
          label="Digite seu E-mail"
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />

        <TextField
          id="Senha"
          name="senha"
          label="Digite sua senha"
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-500 text-neutral-50 px-4 py-2 rounded-2xl cursor-pointer text-center w-full">
          Enviar
        </button>
      </form>
    </main >
  )
}