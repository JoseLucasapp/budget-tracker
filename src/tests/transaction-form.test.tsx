import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TransactionForm } from '../components/transactions/TransactionForm';

describe('TransactionForm', () => {
  it('shows validation errors for invalid submission', async () => {
    const user = userEvent.setup();

    render(
      <TransactionForm
        submitting={false}
        currentTransaction={null}
        onCancelEdit={() => undefined}
        onSubmit={async () => undefined}
      />,
    );

    const description = screen.getByLabelText('Description');
    const amount = screen.getByLabelText('Amount');
    const submitButton = screen.getByRole('button', { name: 'Add transaction' });

    await user.clear(description);
    await user.clear(amount);
    await user.click(submitButton);

    expect(screen.getByText('Description is required.')).toBeInTheDocument();
    expect(screen.getByText('Amount must be greater than zero.')).toBeInTheDocument();
  });
});
