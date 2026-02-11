interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchInput = ({ value, onChange, placeholder = 'Search...' }: Props) => {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      style={{
        marginBottom: 16,
        padding: 8,
        width: '100%',
        maxWidth: 400,
        borderRadius: 8,
      }}
    />
  );
};
