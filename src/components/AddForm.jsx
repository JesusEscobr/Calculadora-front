import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/globalState'

const addForm = () => {

    const [descripcion, setDescripcion] = useState ("")
    const [importe, setImporte] = useState (0)

    const {addMovimiento} = useContext(GlobalContext)

    const onSubmit = (e) => {
        e.preventDefault()

        const nuevoMovimiento = {
            descripcion,
            importe: +importe
        }
        addMovimiento(nuevoMovimiento)
        setDescripcion('')
        setImporte(0)
    }


  return (
    <>
        <h3>Agregar Movimiento</h3>
        <form onSubmit={onSubmit}>
            <div className='form-control'>
                <label htmlFor="descripcion">Descripcion</label>
                <input type="text" 
                    id='descripcion'
                    value={descripcion}
                    placeholder='teclea la descripcion'
                    onChange={(e) => setDescripcion (e.target.value)}
                />
            </div>
            <div className='form-control'>
                <label htmlFor="importe">Importe</label>
                <input type="number" 
                    id='importe'
                    value={importe}
                    placeholder='teclea el importe'
                    onChange={(e) => setImporte (e.target.value)}
                />
            </div>
            <button className='btn'>
                Agregar Movimiento
            </button>
        </form>
    </>
  )
}

export default addForm