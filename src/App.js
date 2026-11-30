import React, { useState, useEffect } from 'react';
import './App.css';
import { Contador } from './componentes/Contador/Contador';
import { HeartEmitter } from './componentes/Contador/HeartEmitter';
import { SobreCarta } from './componentes/SobreCarta/SobreCarta';
import { Modal } from './componentes/Modal/Modal';
import { Ruleta } from './componentes/Ruleta/Ruleta';
import { Lista } from './componentes/Listaa/Listaa';
import { Album } from './componentes/Album/Album';
import { Adviento } from './componentes/Adviento/Adviento';
import { ModalTarea } from './componentes/ModalTarea/ModalTarea';
import { TemaToggle } from './componentes/TemaToggle/TemaToggle';
import { FaPlus } from 'react-icons/fa';
import { useTheme } from './hooks/useTheme';
import { db } from './firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';

function App() {
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);
  const [vistaActual, setVistaActual] = useState('principal');
  const [isTareaModalOpen, setIsTareaModalOpen] = useState(false);
  const [tareas, setTareas] = useState([]);
  const [fotos, setFotos] = useState([]);
  const [cargandoTareas, setCargandoTareas] = useState(true);
  const [cargandoFotos, setCargandoFotos] = useState(true);
  const [errorSync, setErrorSync] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const colRef = collection(db, 'tareas');
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const loadedTareas = [];
        snapshot.docs.forEach(doc => {
          loadedTareas.push({ id: doc.id, ...doc.data() });
        });
        setTareas(loadedTareas);
        setCargandoTareas(false);
      },
      (error) => {
        console.error('Error al escuchar las tareas: ', error);
        setErrorSync(true);
        setCargandoTareas(false);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const colRef = collection(db, 'fotos');
    const q = query(colRef, orderBy('fechaOrden', 'asc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loadedFotos = [];
        snapshot.docs.forEach(doc => {
          loadedFotos.push({ id: doc.id, ...doc.data() });
        });
        setFotos(loadedFotos);
        setCargandoFotos(false);
      },
      (error) => {
        console.error('Error al escuchar las fotos: ', error);
        setErrorSync(true);
        setCargandoFotos(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleCelebrate = () => setCelebrateKey(prevKey => prevKey + 1);
  const openLetterModal = () => setIsLetterModalOpen(true);
  const closeLetterModal = () => setIsLetterModalOpen(false);
  const openTareaModal = () => setIsTareaModalOpen(true);
  const closeTareaModal = () => setIsTareaModalOpen(false);

  const handleAgregarTarea = async (nuevaTarea) => {
    try {
      const colRef = collection(db, 'tareas');
      await addDoc(colRef, nuevaTarea);
    } catch (error) {
      console.error("Error al agregar la tarea: ", error);
    }
  };

  const toggleCompletada = async (id, estadoActual) => {
    try {
      const docRef = doc(db, 'tareas', id);
      await updateDoc(docRef, { completada: !estadoActual });
    } catch (error) {
      console.error("Error al actualizar la tarea: ", error);
    }
  };

  const eliminarTarea = async (id) => {
    try {
      const docRef = doc(db, 'tareas', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error("Error al eliminar la tarea: ", error);
    }
  };

  const handleAgregarFoto = async (nuevaFoto) => {
    try {
      const colRef = collection(db, 'fotos');
      await addDoc(colRef, nuevaFoto);
    } catch (error) {
      console.error("Error al agregar la foto: ", error);
    }
  };

  const handleEliminarFoto = async (id) => {
    try {
      const docRef = doc(db, 'fotos', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error("Error al eliminar la foto: ", error);
    }
  };

  const letterContent = (
    <>
      <p className="letter-greeting">May,</p>
      <p className="letter-content">
        No sé cómo explicarte lo mucho que significás para mí. Sos esa persona con la que me siento yo mismo al 100%. Con vos todo es más fácil, más lindo y más divertido.
        <br />
        <br />
        Gracias por sacarme una sonrisa cada día y por acompañarme en todo, sin importar la situación. Con vos me siento en paz y tranquilo, y me encanta la relación que estamos formando. Amo tus ataques de besos, los detalles, y la forma en que me hacés reír.
        <br />
        <br />
        Gracias por aparecer en mi vida, por cuidarme, por hacerme feliz y por elegirme todos los días. Sos mi churri y mi compañera.
        <br />
        <br />
        Te amo mucho, y sé que siempre voy a querer estar con vos.
      </p>
      <p className="letter-signature-name">Corti</p>
    </>
  );

  return (
    <div className="App">
      <nav className="nav-bar" aria-label="Secciones">
        <div className="nav-buttons">
          <button
            className={`nav-button ${vistaActual === 'principal' ? 'active' : ''}`}
            onClick={() => setVistaActual('principal')}
            aria-current={vistaActual === 'principal' ? 'page' : undefined}
          >
            Principal
          </button>
          <button
            className={`nav-button ${vistaActual === 'lista' ? 'active' : ''}`}
            onClick={() => setVistaActual('lista')}
            aria-current={vistaActual === 'lista' ? 'page' : undefined}
          >
            Lista a futuro
          </button>
          <button
            className={`nav-button ${vistaActual === 'album' ? 'active' : ''}`}
            onClick={() => setVistaActual('album')}
            aria-current={vistaActual === 'album' ? 'page' : undefined}
          >
            Álbum
          </button>
          <button
            className={`nav-button ${vistaActual === 'adviento' ? 'active' : ''}`}
            onClick={() => setVistaActual('adviento')}
            aria-current={vistaActual === 'adviento' ? 'page' : undefined}
          >
            Adviento
          </button>
        </div>
        <TemaToggle theme={theme} onToggle={toggleTheme} />
      </nav>

      {errorSync && (
        <div className="sync-error" role="status">
          No pudimos conectar con la base de datos. Los cambios no se van a guardar
          hasta que se restablezca la conexión.
        </div>
      )}

      {vistaActual === 'principal' ? (
        <div className="main-content-area">
          <Contador onCelebrate={handleCelebrate} />
          <div className="separator-line"></div>
          <p className="connecting-phrase">¡Más sorpresas!</p>
          <SobreCarta onOpenLetter={openLetterModal} />
          <div className="separator-line"></div>
          <Ruleta />
        </div>
      ) : vistaActual === 'lista' ? (
        <>
          <Lista
            tareas={tareas}
            toggleCompletada={toggleCompletada}
            eliminarTarea={eliminarTarea}
            cargando={cargandoTareas}
          />
          <button className="add-task-button" onClick={openTareaModal} aria-label="Agregar tarea">
            <FaPlus className="add-task-icon" aria-hidden="true" />
          </button>
        </>
      ) : vistaActual === 'album' ? (
        <Album
          fotos={fotos}
          agregarFoto={handleAgregarFoto}
          eliminarFoto={handleEliminarFoto}
          cargando={cargandoFotos}
        />
      ) : (
        <Adviento />
      )}

      <HeartEmitter triggerCount={celebrateKey} />

      <Modal isOpen={isLetterModalOpen} onClose={closeLetterModal} ariaLabel="Carta">
        {letterContent}
      </Modal>

      <ModalTarea
        isOpen={isTareaModalOpen}
        onClose={closeTareaModal}
        onAgregarTarea={handleAgregarTarea}
      />
    </div>
  );
}

export default App;