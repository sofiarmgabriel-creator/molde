// Menu for the app. Spec: components/menu/README.md. On phones it opens as an action sheet from the bottom.
//   <Menu title="Trip to Lisbon"
//     trigger={(open) => <IconButton icon="dots-three" label="More options for Trip to Lisbon" onPress={open} />}
//     items={[
//       { key: 'edit', label: 'Edit', icon: 'pencil-simple', onPress: edit },
//       { key: 'share', label: 'Share', icon: 'share-network', onPress: share },
//       { key: 'delete', label: 'Delete', icon: 'trash', tone: 'danger', dividerBefore: true, onPress: confirmDelete },
//     ]} />
import React, { useState } from 'react';
import { IconName } from './Icon';
import { OptionSheet } from './OptionSheet';

export type MenuItem = {
  key: string;
  label: string;
  icon?: IconName;
  hint?: string;
  onPress: () => void;
  disabled?: boolean;
  /** Destructive items (Delete, Remove) are always red. 'error' is the older name. */
  tone?: 'danger' | 'error';
  dividerBefore?: boolean;
  /** For choices like "Sort by": shows a ✓ on the current one. */
  checked?: boolean;
};

export function Menu({ title, items, trigger }: { title: string; items: MenuItem[]; trigger: (open: () => void) => React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {trigger(() => setOpen(true))}
      <OptionSheet
        visible={open}
        title={title}
        role="menuitem"
        items={items}
        onPick={(k) => items.find((i) => i.key === k)?.onPress()}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
