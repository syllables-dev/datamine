export interface Embed {
  author?: { icon_url?: string; name: string; url?: string };
  color?: number;
  description?: string;
  fields?: { inline?: boolean; name: string; value: string }[];
  footer?: { text: string };
  timestamp?: string;
  title?: string;
  url?: string;
}

interface LinkButton {
  label: string;
  style: 5;
  type: 2;
  url: string;
}

export interface ActionRow {
  components: LinkButton[];
  type: 1;
}

export interface MessagePayload {
  components?: ActionRow[];
  embeds?: Embed[];
}

export interface Message {
  id: string;
}

export interface Channel {
  id: string;
}
