import { moroccoStates } from "@/lib/morocco-states";

export default function MoroccoStateField({ name = "state", required = true, autoComplete }: { name?: string; required?: boolean; autoComplete?: string }) {
  return <label>Région / province<select name={name} defaultValue="" required={required} autoComplete={autoComplete}><option value="" disabled>Choisir une région</option>{moroccoStates.map(([code, label]) => <option key={code} value={code}>{label}</option>)}</select></label>;
}
