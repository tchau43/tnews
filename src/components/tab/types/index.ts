import type { JSX } from 'react';

export type TabCfg =
  | {
      type: 'icon';
      label: string;
      render: (c: string, s?: number) => JSX.Element;
    }
  | {
      type: 'image';
      label: string;
      source: any;
      sourceActive?: any;
      tintable?: boolean;
    };
