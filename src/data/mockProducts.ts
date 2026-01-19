import type { Product } from '../types';

export const products: Product[] = [
    {
        id: 1,
        nombre: 'Té de Manzanilla Orgánica',
        precio: 85.00,
        imagen_url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
        descripcion: 'Manzanilla 100% orgánica recolectada a mano. Ideal para el estrés y problemas digestivos.',
        faqs: [
            { question: '¿Cómo se prepara?', answer: 'Infusionar una cucharada en agua hirviendo por 5 minutos.' },
            { question: '¿Es apto para niños?', answer: 'Sí, es seguro para niños en dosis moderadas.' }
        ]
    },
    {
        id: 2,
        nombre: 'Aceite Esencial de Lavanda',
        precio: 250.00,
        imagen_url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
        descripcion: 'Extracto puro de lavanda. Perfecto para aromaterapia y relajación profunda.',
        faqs: [
            { question: '¿Se puede aplicar en la piel?', answer: 'Sí, diluido en un aceite portador.' },
            { question: '¿Origen?', answer: 'Cultivado y procesado en campos locales.' }
        ]
    },
    {
        id: 3,
        nombre: 'Jarabe de Eucalipto y Miel',
        precio: 120.00,
        imagen_url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
        descripcion: 'Alivio natural para la tos y congestión. Elaborado con miel de abeja pura y extracto de eucalipto.',
        faqs: [
            { question: '¿Contiene azúcar añadida?', answer: 'No, solo la fructosa natural de la miel.' },
            { question: '¿Caducidad?', answer: 'Consumir preferentemente antes de 6 meses.' }
        ]
    },
    {
        id: 4,
        nombre: 'Mix de Hierbas relajantes',
        precio: 150.00,
        imagen_url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
        descripcion: 'Mezcla exclusiva de valeriana, pasiflora y melisa para combatir el insomnio.',
        faqs: [
            { question: '¿Dosis recomendada?', answer: 'Una taza 30 minutos antes de dormir.' }
        ]
    }
];
