import React from 'react';
import { mount } from 'enzyme';
import SortableTree from './react-sortable-tree';

// The real backend throws when a second one is set up; the test backend from __mocks__ does not.
jest.unmock('react-dnd-html5-backend');

// Own file: the check needs a module registry where no other test left a mounted tree behind.
describe('<SortableTree /> shared drag-and-drop manager', () => {
  it('keeps a single HTML5 backend when every rendered tree is replaced at once', () => {
    const Trees = ({ ids, treeData }) =>
      ids.map(id => (
        <SortableTree key={id} treeData={treeData} onChange={() => {}} />
      ));
    const wrapper = mount(
      <Trees ids={['a', 'b']} treeData={[{ title: 'a' }]} />
    );

    // Both trees unmount and two new ones mount in the same commit
    wrapper.setProps({ ids: ['c', 'd'] });

    // A row mounted afterwards registers its drag handlers
    expect(() =>
      wrapper.setProps({ treeData: [{ title: 'a' }, { title: 'b' }] })
    ).not.toThrow();
    expect(wrapper.find('ReactSortableTree')).toHaveLength(2);

    wrapper.unmount();
  });
});
