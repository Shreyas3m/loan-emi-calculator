import { useState } from 'react'
import './App.css'

function App() {
  const [loanAmount, setLoanAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [loanTenure, setLoanTenure] = useState('')
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  function calculateEMI(event) {
    event.preventDefault()

    const principal = Number(loanAmount)
    const annualRate = Number(interestRate)
    const years = Number(loanTenure)

    if (
      loanAmount.trim() === '' ||
      interestRate.trim() === '' ||
      loanTenure.trim() === ''
    ) {
      setError('Please fill in all the fields.')
      setResults(null)
      return
    }

    if (!Number.isFinite(principal) || principal <= 0) {
      setError('Loan amount must be greater than zero.')
      setResults(null)
      return
    }

    if (!Number.isFinite(annualRate) || annualRate < 0) {
      setError('Interest rate cannot be negative.')
      setResults(null)
      return
    }

    if (!Number.isFinite(years) || years <= 0) {
      setError('Loan tenure must be greater than zero.')
      setResults(null)
      return
    }

    const monthlyRate = annualRate / 12 / 100
    const numberOfMonths = years * 12

    let monthlyEMI

    if (monthlyRate === 0) {
      monthlyEMI = principal / numberOfMonths
    } else {
      const rateFactor = Math.pow(1 + monthlyRate, numberOfMonths)

      monthlyEMI =
        (principal * monthlyRate * rateFactor) / (rateFactor - 1)
    }

    const totalPayment = monthlyEMI * numberOfMonths
    const totalInterest = totalPayment - principal

    setResults({
      monthlyEMI,
      totalInterest,
      totalPayment,
    })

    setError('')
  }

  function resetCalculator() {
    setLoanAmount('')
    setInterestRate('')
    setLoanTenure('')
    setResults(null)
    setError('')
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <main className="calculator-container">
      <h1 className="calculator-title">Loan EMI Calculator</h1>

      <p className="calculator-description">
        Calculate your monthly loan payment and total interest easily.
      </p>

      <section className="calculator-card">
        <form onSubmit={calculateEMI}>
          <div className="input-group">
            <label htmlFor="loanAmount">Loan Amount (₹)</label>
            <input
              id="loanAmount"
              type="number"
              min="0"
              step="any"
              placeholder="Enter loan amount"
              value={loanAmount}
              onChange={(event) => setLoanAmount(event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="interestRate">Annual Interest Rate (%)</label>
            <input
              id="interestRate"
              type="number"
              min="0"
              step="any"
              placeholder="Enter annual interest rate"
              value={interestRate}
              onChange={(event) => setInterestRate(event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="loanTenure">Loan Tenure (Years)</label>
            <input
              id="loanTenure"
              type="number"
              min="0"
              step="any"
              placeholder="Enter loan tenure in years"
              value={loanTenure}
              onChange={(event) => setLoanTenure(event.target.value)}
            />
          </div>

          <button type="submit" className="calculate-button">
            Calculate EMI
          </button>

          <button
            type="button"
            className="reset-button"
            onClick={resetCalculator}
          >
            Reset
          </button>

          {error && <p className="error-message" role="alert">{error}</p>}
        </form>

        {results && (
          <div className="result-section" aria-live="polite">
            <h2>Calculation Results</h2>

            <div className="result-item">
              <span>Monthly EMI</span>
              <strong>{formatCurrency(results.monthlyEMI)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatCurrency(results.totalInterest)}</strong>
            </div>

            <div className="result-item">
              <span>Total Repayment</span>
              <strong>{formatCurrency(results.totalPayment)}</strong>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default App