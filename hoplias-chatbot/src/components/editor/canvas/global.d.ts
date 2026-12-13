import { fabric } from 'fabric';

declare global {
  interface Window {
    gifler: any;
    fabric: typeof fabric;
  }

  namespace fabric {
    class Gif extends fabric.Object {}
    class Arrow extends fabric.Object {}
    class Iframe extends fabric.Object {}
    class Chart extends fabric.Object {}
    class Element extends fabric.Object {}
    class Video extends fabric.Object {}
    class Node extends fabric.Object {}
    class Link extends fabric.Object {}
    class CurvedLink extends fabric.Object {}
    class OrthogonalLink extends fabric.Object {}
  }
}
