import Select from '@components/select/Select';
import { cleanup, render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('<Select />', () => {
  const options = [
    { label: 'Option 1', value: 'option 1' },
    { label: 'Option 2', value: 'option 2' },
    { label: 'Option 3', value: 'option 3' }
  ];
  const props = {
    selectedOption: { label: 'Selected', value: 'selected' },
    placeholder: { label: 'Placeholder', value: 'placeholder' },
    onChange: () => {},
    options
  };

  beforeEach(() => {
    render(<Select selectedOption={props.selectedOption} onChange={props.onChange} options={props.options} />);
  });
  afterEach(() => {
    cleanup();
  });

  describe('default state', () => {
    it('renders select button', () => {
      const button = screen.getByRole('button', { name: 'Selected' });
      expect(button).toBeInTheDocument();
      expect(button).toBeVisible();
    });

    it('shows selected option label when selectedOption is defined', () => {
      expect(screen.getByText(props.selectedOption.label)).toBeInTheDocument();
      expect(screen.queryByText(props.placeholder.label)).not.toBeInTheDocument();
    });

    it('shows placeholder when selectedOption is undefined', () => {
      cleanup();
      render(
        <Select
          options={props.options}
          selectedOption={undefined}
          placeholder={props.placeholder}
          onChange={props.onChange}
        />
      );
      expect(screen.getByRole('button', { name: 'Placeholder' })).toBeInTheDocument();
    });

    it('does not render menu initially', () => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('when opened', () => {
    const user = userEvent.setup();

    beforeEach(async () => {
      await user.click(screen.getByRole('button', { name: 'Selected' }));
    });

    it('renders menu (listbox)', () => {
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });

    it('renders all options', () => {
      const menuItems = screen.getAllByRole('option');
      expect(menuItems).toHaveLength(3);
      menuItems.forEach((menuItem, i) => {
        const { getByText } = within(menuItem);
        expect(getByText(options[i].label)).toBeInTheDocument();
      });
    });

    describe.each(options)('selecting $label', (item) => {
      beforeEach(() => {
        cleanup();
      });

      it('calls onChange when different option selected', async () => {
        const onChangeSpy = vi.fn();
        render(
          <Select
            options={props.options}
            selectedOption={undefined}
            placeholder={props.placeholder}
            onChange={onChangeSpy}
          />
        );
        await user.click(screen.getByRole('button', { name: 'Placeholder' }));
        await user.click(screen.getAllByRole('option')[options.indexOf(item)]);
        expect(onChangeSpy).toHaveBeenCalledTimes(1);
      });

      it('does not call onChange when same option selected', async () => {
        const onChangeSpy = vi.fn();
        render(
          <Select
            options={props.options}
            selectedOption={options[options.indexOf(item)]}
            placeholder={props.placeholder}
            onChange={onChangeSpy}
          />
        );
        await user.click(screen.getByRole('button', { name: item.label }));
        await user.click(screen.getAllByRole('option')[options.indexOf(item)]);
        expect(onChangeSpy).not.toHaveBeenCalled();
      });
    });
  });

  it('has no accessibility violations', async () => {
    const { default: axe } = await import('axe-core');
    const { container } = render(
      <Select selectedOption={props.selectedOption} onChange={props.onChange} options={props.options} />
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
