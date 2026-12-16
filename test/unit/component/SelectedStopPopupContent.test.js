import { expect } from 'chai';
import { describe, it } from 'mocha';
import React from 'react';
import { shallow } from 'enzyme';
import { mockContext } from '../helpers/mock-context';
import { mockMatch } from '../helpers/mock-router';

import SelectedStopPopupContent from '../../../app/component/SelectedStopPopupContent';

const stop = {
  gtfsId: 'embark:1001',
  code: '1001',
  name: 'Main St & 1st Ave',
  lat: 35.47,
  lon: -97.52,
};

const header = (props, pathname = '/stops/embark:1001') =>
  shallow(<SelectedStopPopupContent {...props} />, {
    context: {
      ...mockContext,
      match: { ...mockMatch, location: { ...mockMatch.location, pathname } },
    },
  })
    .find('.selected-stop-header')
    .text();

describe('<SelectedStopPopupContent />', () => {
  it('should show the stop code in the header', () => {
    expect(header({ stop })).to.equal('Stop 1001');
  });

  it('should show only "Stop" when the stop has no code', () => {
    expect(header({ stop: { ...stop, code: null } })).to.equal('Stop');
  });

  it('should label bike stations as such', () => {
    expect(header({ stop }, '/bikestations/1001')).to.equal('Bike station');
  });
});
