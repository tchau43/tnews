import type * as React from 'react';

export interface TabCfg {
  type: 'icon' | 'image' | 'component';
  label: string;
  render?: (color: string, size?: number) => React.ReactNode;
  source?: any;
  sourceActive?: any;
  tintable?: boolean;
  component?: React.ComponentType<any>; 
  activeComponent?: React.ComponentType<any>;
  inactiveComponent?: React.ComponentType<any>;
}