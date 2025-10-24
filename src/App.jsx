import { useEffect, useState } from 'react'
import './App.css'
import { MdDelete, MdEdit } from 'react-icons/md'
import { CiSearch } from 'react-icons/ci'
import { FaUserPlus } from 'react-icons/fa'
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md'

function App() {
  const [link] = useState('https://jsonplaceholder.typicode.com/users')
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [dark, setDark] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [city, setCity] = useState('')
  const [editId, setEditId] = useState(null)


  const getData = async () => {
    const req = await fetch(link);
    const res = await req.json();
    setData(res);
  };

  useEffect(() => {
    getData();
  }, []);

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const save = () => {
    if (!name || !email || !username || !city) {
      alert('Fill all gaps!')
      return
    }

    if (editId) {
      setData(prev =>
        prev.map(u =>
          u.id === editId ? { ...u, name, email, username, address: { city } } : u
        )
      )
      setEditId(null)
    } else {
      const newUser = {
        id: Date.now(),
        name,
        email,
        username,
        address: { city }
      }
      setData(prev => [...prev, newUser])
    }

    setName('')
    setEmail('')
    setUsername('')
    setCity('')
  }

  const deleteUser = (id) => {
    if (confirm('Delete user?')) {
      setData(prev => prev.filter(u => u.id !== id))
    }
  }
  const edit = user => {
    setName(user.name)
    setEmail(user.email)
    setUsername(user.username)
    setCity(user.address.city)
    setEditId(user.id)
  }

  return (
    <div className={dark ? 'dark-mode' : ''}>
      <header className='container'>
        <div className="search">
          <input type="text" placeholder="Поиск по имени..." value={search} onChange={(e) => {
            setSearch(e.target.value)
          }} />
          <CiSearch className='search_icon' />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={getData}> Refresh</button>
          <FaUserPlus
            style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            onClick={save}
          />
          {dark ? (
            <MdOutlineLightMode style={{ width: '30px', height: '30px', cursor: 'pointer' }}
              onClick={() => setDark(false)}
            />
          ) : (
            <MdOutlineDarkMode
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
              onClick={() => setDark(true)}
            />
          )}
        </div>
      </header>

      <div className="modal">
        <input type="text" placeholder='Name' value={name} onInput={(e) => {
          setName(e.target.value)
        }} />
        <input type="text" placeholder='Email' value={email} onInput={(e) => {
          setEmail(e.target.value)
        }} />
        <input type="text" placeholder='Username' value={username} onInput={(e) => {
          setUsername(e.target.value)
        }} />
        <input type="text" placeholder='City' value={city} onInput={(e) => {
          setCity(e.target.value)
        }} />
        <button onClick={save}>{editId ? 'Update' : 'Save'}</button>
      </div>

      <div className="container cards">
        {filtered.length > 0 ? (filtered.map(item => (
            <div className="card" key={item.id}>
              <div className="info">
                <h2><span>name:</span> {item.name}</h2>
                <h3><span>userName:</span> {item.username}</h3>
                <h3><span>email:</span> {item.email}</h3>
                <p><span>address:</span> c. {item.address.city}</p>
              </div>
              <div className="icons">
                <MdEdit className='edit' onClick={() => edit(item)} />
                <MdDelete className='delete' onClick={() => deleteUser(item.id)} />
              </div>
            </div>
          ))
        ) : (
          <p>Undefined</p>
        )}

      </div>
    </div>
  )
}

export default App