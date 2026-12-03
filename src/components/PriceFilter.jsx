import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const PRICE_PRESETS = [
  { id: 'under-3000', label: 'Under ₹3,000', min: '', max: '3000' },
  { id: '3000-6000', label: '₹3,000 – ₹6,000', min: '3000', max: '6000' },
  { id: 'above-6000', label: 'Above ₹6,000', min: '6000', max: '' }
];

export default function PriceFilter({
  minPrice,
  maxPrice,
  maxSliderLimit = 15000,
  onApply,
  onClear
}) {
  const [draftMin, setDraftMin] = useState(minPrice);
  const [draftMax, setDraftMax] = useState(maxPrice);
  const [error, setError] = useState('');

  useEffect(() => {
    setDraftMin(minPrice);
    setDraftMax(maxPrice);
    setError('');
  }, [minPrice, maxPrice]);

  const sliderCap = Math.max(10000, Math.ceil(maxSliderLimit / 1000) * 1000);
  const numericDraftMax =
    draftMax !== '' && Number.isFinite(Number(draftMax))
      ? Math.min(sliderCap, Math.max(0, Number(draftMax)))
      : sliderCap;

  const sliderProgress =
    sliderCap > 0 ? Math.round((numericDraftMax / sliderCap) * 100) : 100;

  const handleSliderChange = (event) => {
    const nextVal = Number(event.target.value);
    const nextMaxStr = nextVal >= sliderCap ? '' : String(nextVal);
    setDraftMax(nextMaxStr);
    if (draftMin !== '' && Number(draftMin) > nextVal) {
      setDraftMin('0');
    }
    setError('');
  };

  const handlePresetClick = (preset) => {
    setDraftMin(preset.min);
    setDraftMax(preset.max);
    setError('');
    onApply({ min: preset.min, max: preset.max });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const minStr = String(draftMin).trim();
    const maxStr = String(draftMax).trim();

    if (minStr !== '' && (Number.isNaN(Number(minStr)) || Number(minStr) < 0)) {
      setError('Minimum price cannot be negative.');
      return;
    }
    if (maxStr !== '' && (Number.isNaN(Number(maxStr)) || Number(maxStr) < 0)) {
      setError('Maximum price cannot be negative.');
      return;
    }
    if (minStr !== '' && maxStr !== '' && Number(minStr) > Number(maxStr)) {
      setError('Minimum price cannot exceed maximum price.');
      return;
    }

    setError('');
    onApply({ min: minStr, max: maxStr });
  };

  const handleReset = () => {
    setDraftMin('');
    setDraftMax('');
    setError('');
    onClear();
  };

  const isPresetActive = (preset) =>
    String(draftMin).trim() === preset.min &&
    String(draftMax).trim() === preset.max;

  return (
    <form className="filter-group" onSubmit={handleSubmit} noValidate>
      <h3 className="filter-group-title">
        Price Range <span className="price-unit-muted">/ night</span>
      </h3>

      <div className="price-slider-wrap">
        <input
          type="range"
          min="0"
          max={sliderCap}
          step="500"
          value={numericDraftMax}
          onChange={handleSliderChange}
          aria-label="Maximum nightly price slider"
          className="price-range-slider"
          style={{
            background: `linear-gradient(to right, var(--blue) 0%, var(--blue) ${sliderProgress}%, #d6dee8 ${sliderProgress}%, #d6dee8 100%)`
          }}
        />
        <div className="price-slider-labels">
          <span>₹0</span>
          <strong>
            {draftMax === '' || numericDraftMax >= sliderCap
              ? `Up to ₹${sliderCap.toLocaleString('en-IN')}+`
              : `Up to ₹${numericDraftMax.toLocaleString('en-IN')}`}
          </strong>
        </div>
      </div>

      <div className="price-presets" role="group" aria-label="Quick price range presets">
        {PRICE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`price-preset-pill ${isPresetActive(preset) ? 'active' : ''}`}
            onClick={() => handlePresetClick(preset)}
            aria-pressed={isPresetActive(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="price-inputs">
        <label htmlFor="min-price-input">
          <span>Min (₹)</span>
          <input
            id="min-price-input"
            type="number"
            min="0"
            step="1"
            value={draftMin}
            onChange={(e) => {
              setDraftMin(e.target.value);
              setError('');
            }}
            placeholder="0"
          />
        </label>

        <label htmlFor="max-price-input">
          <span>Max (₹)</span>
          <input
            id="max-price-input"
            type="number"
            min="0"
            step="1"
            value={draftMax}
            onChange={(e) => {
              setDraftMax(e.target.value);
              setError('');
            }}
            placeholder="Any"
          />
        </label>
      </div>

      {error && (
        <p className="filter-error" role="alert">
          {error}
        </p>
      )}

      <div className="price-filter-actions">
        <button type="submit" className="button button-primary apply-filter-btn">
          Apply
        </button>
        <button
          type="button"
          className="button button-light reset-filter-btn"
          onClick={handleReset}
          title="Reset price filter"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </form>
  );
}
