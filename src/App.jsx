import React, { useEffect } from 'react'

const App = () => {
  async function showApi() {
    const res = await fetch(`${import.meta.env.BASE_URL}/user`)
    const data = await res.json()
    console.log(data)
  }
  useEffect(() => {
    showApi()
  }, [])
  return (
    <div>

    </div>
  )
}

export default App
