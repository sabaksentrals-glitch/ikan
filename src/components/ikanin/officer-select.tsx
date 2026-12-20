import { activeOfficers } from "@/lib/ikanin/officers";
import { useIkanin } from "@/lib/ikanin/store";

export function OfficerSelect({ required = true, id = "pic-name" }: { required?: boolean; id?: string }) {
  const shop = useIkanin((s) => s.shop);
  const picName = useIkanin((s) => s.picName);
  const setPicName = useIkanin((s) => s.setPicName);
  const officers = activeOfficers(shop);

  return (
    <div className="field">
      <label htmlFor={id}>Penanggung jawab</label>
      <select
        id={id}
        name="pic_name"
        required={required}
        value={picName}
        onChange={(e) => setPicName(e.target.value)}
      >
        <option value="">Pilih PJ</option>
        {officers.map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}
