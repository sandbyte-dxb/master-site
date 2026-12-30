// Partner, collection and product schema from the SEO team, one entry per page: "/page-path": [blocks].
// The text is approved wording, stored exactly as in their Word files (30 Dec 2026); PageSchema only swaps the image
// domain and the GS IT company reference when printing. It is NOT read from the page:
// the names and descriptions differ from the meta descriptions and cards on purpose. To update a page, replace its
// blocks in the JSON file. When a product card or service card is added, removed or renamed, update its entry too.

import partners from "./partners.json";
import collections from "./collections.json";
import acronis from "./products/acronis.json";
import barco from "./products/barco.json";
import cisco from "./products/cisco.json";
import clevertouch from "./products/clevertouch.json";
import fortinet from "./products/fortinet.json";
import huawei from "./products/huawei.json";
import logitech from "./products/logitech.json";
import maxhub from "./products/maxhub.json";
import neat from "./products/neat.json";
import onescreen from "./products/onescreen.json";
import sophos from "./products/sophos.json";
import synology from "./products/synology.json";
import ubiquiti from "./products/ubiquiti.json";
import yealink from "./products/yealink.json";
import yeastar from "./products/yeastar.json";

export const pageSchema: Record<string, object[] | undefined> = {
  ...partners,
  ...collections,
  ...acronis,
  ...barco,
  ...cisco,
  ...clevertouch,
  ...fortinet,
  ...huawei,
  ...logitech,
  ...maxhub,
  ...neat,
  ...onescreen,
  ...sophos,
  ...synology,
  ...ubiquiti,
  ...yealink,
  ...yeastar,
};
