import React from 'react';

export interface SocialLink {
  name: string;
  icon: React.ReactNode;
  url: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
}

export interface CarDetails {
  model: string;
  price: string;
  year: string;
  image: string;
}