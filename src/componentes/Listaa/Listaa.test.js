import { render, screen } from '@testing-library/react';
import { Lista } from './Listaa';

const noop = () => {};

test('muestra el estado de carga', () => {
  render(<Lista tareas={[]} toggleCompletada={noop} eliminarTarea={noop} cargando />);
  expect(screen.getByText(/cargando tus planes/i)).toBeInTheDocument();
});

test('muestra el estado vacío cuando no hay tareas', () => {
  render(
    <Lista tareas={[]} toggleCompletada={noop} eliminarTarea={noop} cargando={false} />
  );
  expect(screen.getByText(/ingresa la primer tarea/i)).toBeInTheDocument();
});

test('ordena las tareas por fecha usando fechaOrden', () => {
  const tareas = [
    { id: 'b', texto: 'Segunda', fecha: '20.09.2025', fechaOrden: '2025-09-20', completada: false },
    { id: 'a', texto: 'Primera', fecha: '10.09.2025', fechaOrden: '2025-09-10', completada: false },
  ];

  const { container } = render(
    <Lista tareas={tareas} toggleCompletada={noop} eliminarTarea={noop} cargando={false} />
  );

  const textos = Array.from(container.querySelectorAll('.task-text')).map(
    (nodo) => nodo.textContent
  );
  expect(textos).toEqual(['Primera', 'Segunda']);
});
