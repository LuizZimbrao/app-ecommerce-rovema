import React, { useState, useEffect } from 'react';
import { Slider } from 'antd';
import styles from './slider-range.module.scss';

type SliderRangeProps = {
  parcel: [number, number] | number;
  min: number;
  max: number;
  singleValue?: boolean;
  label: string;
  onChange: (value: [number, number] | number) => void
};

export function SliderRange({
  parcel,
  min,
  max,
  singleValue = false,
  label,
  onChange,
}: SliderRangeProps) {
  const [localValues, setLocalValues] = useState<[number, number] | number>(parcel);

  const handleSliderChange = (values: number | number[]) => {
    if (singleValue) {
      if (typeof values === 'number') {
        setLocalValues(values);
        onChange(values)
      }
    } else {
      if (Array.isArray(values) && values.length === 2) {
        setLocalValues([values[0], values[1]]);
        onChange([values[0], values[1]])
      }
    }
  };

  const formatValue = (value: number) => 
    Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value);

  return (
    <div className={styles.slider}>
      <label className={styles.title}>{label}</label>
      <Slider
        range={!singleValue as any}
        min={min}
        max={max}
        value={Array.isArray(localValues) ? localValues : [localValues, localValues]}
        className={styles.antSlider}
        onChange={handleSliderChange}
        tooltip={{ formatter: (value) => value && formatValue(value) }}
      />
      <div className={styles.legend}>
        <span>{formatValue(Array.isArray(localValues) ? localValues[0] : min)}</span>
        <span className={styles.legendItemEnd}>
          {formatValue(Array.isArray(localValues) ? localValues[1] : localValues)}
        </span>
      </div>
    </div>
  );
}

export default SliderRange;