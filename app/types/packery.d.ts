declare module "packery" {
  interface PackeryOptions {
    itemSelector?: string;
    gutter?: number;
    percentPosition?: boolean;
    transitionDuration?: number | string;
    resize?: boolean;
  }

  export default class Packery {
    constructor(element: Element, options?: PackeryOptions);
    options: PackeryOptions;
    layout(): void;
    destroy(): void;
  }
}
