// 1. Definimos las "formas" que tendrán nuestros datos (Interfaces)
export interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
  precio: number;
}

export interface Monitor {
  id: number;
  nombre: string;
  especialidad: string;
  imagen: string;
}

export interface ClaseHorario {
  dia: string;
  hora: string;
  actividad: string;
}

// 2. Exportamos los datos
export const ACTIVIDADES: Actividad[] = [
  {
    id: 1,
    nombre: 'Fútbol Sala',
    descripcion: 'Entrenamientos para todas las edades.',
    imagen: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500',
    precio: 30,
  },
  {
    id: 2,
    nombre: 'Baloncesto',
    descripcion: 'Mejora tu técnica y juega en equipo.',
    imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500',
    precio: 35,
  },
  {
    id: 3,
    nombre: 'Natación',
    descripcion: 'Clases en la piscina municipal.',
    imagen: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500',
    precio: 40,
  },
];

export const MONITORES: Monitor[] = [
  {
    id: 1,
    nombre: 'Carlos Pérez',
    especialidad: 'Fútbol Sala',
    imagen: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    nombre: 'Laura Gómez',
    especialidad: 'Baloncesto',
    imagen: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    nombre: 'Javier Ruiz',
    especialidad: 'Natación',
    imagen: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
];

export const HORARIOS: ClaseHorario[] = [
  { dia: 'Lunes', hora: '16:00 - 17:30', actividad: 'Fútbol Sala (Infantil)' },
  { dia: 'Martes', hora: '17:30 - 19:00', actividad: 'Baloncesto (Cadete)' },
  { dia: 'Miércoles', hora: '16:00 - 17:30', actividad: 'Natación (Todos)' },
  { dia: 'Jueves', hora: '18:00 - 19:30', actividad: 'Fútbol Sala (Adultos)' },
  { dia: 'Viernes', hora: '17:00 - 18:30', actividad: 'Baloncesto (Adultos)' },
];
