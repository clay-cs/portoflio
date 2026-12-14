// Certificate images as data URLs. Loaded only when the page is opened from disk,
// where WebGL is not allowed to read image files.
import cpts from '../assets/screen/cpts.webp';
import crta from '../assets/screen/crta.webp';
import adrts from '../assets/screen/ad-rts.webp';
import crtid from '../assets/screen/crt-id.webp';
import crtcoi from '../assets/screen/crt-coi.webp';
import mcrta from '../assets/screen/mcrta.webp';
import k8s from '../assets/screen/k8s-rta.webp';
import cpia from '../assets/screen/cpia.webp';
import csf from '../assets/screen/csf.webp';
window.CERT_IMAGES = { cpts, crta, 'ad-rts': adrts, 'crt-id': crtid, 'crt-coi': crtcoi, mcrta, 'k8s-rta': k8s, cpia, csf };
