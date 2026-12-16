import MDXComponents from '@theme-original/MDXComponents';
import Ablauf, {Schritt} from '@site/src/components/Ablauf';
import Embed from '@site/src/components/Embed';
import FirmwareNotes from '@site/src/components/FirmwareNotes';
import Menueweg from '@site/src/components/Menueweg';
import Unterseiten from '@site/src/components/Unterseiten';
import Video from '@site/src/components/Video';
import {Kachel, Kacheln} from '@site/src/components/Kacheln';
import Knopf from '@site/src/components/Knopf';
import NurFuer from '@site/src/components/NurFuer';
import NurSprache from '@site/src/components/NurSprache';
import RollenKarte from '@site/src/components/RollenKarte';

/**
 * Global in allen Markdown-Dateien verfügbare Komponenten – so brauchen die
 * migrierten Wiki-Seiten keine Import-Zeilen.
 */
export default {
  ...MDXComponents,
  Ablauf,
  Schritt,
  Embed,
  FirmwareNotes,
  Menueweg,
  Unterseiten,
  Video,
  Kacheln,
  Kachel,
  Knopf,
  NurFuer,
  NurSprache,
  // Im Markdown steht `<Rollenwahl />`: Dort geht es um die Wahl,
  // nicht um den Kasten, in dem sie steckt.
  Rollenwahl: RollenKarte,
};
