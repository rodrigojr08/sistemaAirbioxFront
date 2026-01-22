import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  // Base / Layout
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonItem,
  IonLabel,
  IonList,
  IonInput,
  IonIcon,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonText,

  // Grid
  IonGrid,
  IonRow,
  IonCol,
<<<<<<< HEAD

  // Badge / Chip
  IonBadge,
  IonChip,   // 👈 ADICIONE ESTA LINHA

  // Card
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonCardSubtitle,
  IonSelect,
  IonSelectOption,
  IonModal, 
  IonDatetimeButton, 
  IonDatetime,
} from '@ionic/angular/standalone';
=======
>>>>>>> 4fdbfd15 (correção dos imports)

  // Badge / Chip
  IonBadge,
  IonChip,   // 👈 ADICIONE ESTA LINHA

  // Card
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
  IonCardSubtitle,
  IonSelect,
  IonSelectOption,
  IonModal, 
  IonDatetimeButton, 
  IonDatetime,
} from '@ionic/angular/standalone';

export const SHARED_IMPORTS = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,

  // Base
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFooter,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonItem,
  IonLabel,
  IonList,
  IonInput,
  IonIcon,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonText,
<<<<<<< HEAD
<<<<<<< HEAD
  IonModal, 
  IonDatetimeButton, 
  IonDatetime,
=======
>>>>>>> 4fdbfd15 (correção dos imports)
=======
  IonModal, 
  IonDatetimeButton, 
  IonDatetime,
>>>>>>> 824ba258 (Finalização do sistema Mapa)

  // Grid
  IonGrid,
  IonRow,
  IonCol,

  // Badge / Chip
  IonBadge,
  IonChip,

  // Card
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonCardTitle,
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 194299bc (modificação para tipo ser select no relatorio de banco de horas)
  IonCardSubtitle,

  IonSelect,
  IonSelectOption,
<<<<<<< HEAD
=======
  IonCardSubtitle
>>>>>>> 4fdbfd15 (correção dos imports)
=======
>>>>>>> 194299bc (modificação para tipo ser select no relatorio de banco de horas)
];