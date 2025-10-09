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
  IonModal, 
  IonDatetimeButton, 
  IonDatetime,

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
  IonCardSubtitle,

  IonSelect,
  IonSelectOption,
];