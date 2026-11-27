// Modèle d'article – TypeScript contrôle la forme à la compilation
export interface Article {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high'; // union littérale : seules ces 3 valeurs
  dueDate?: string;                     // propriété optionnelle
}
