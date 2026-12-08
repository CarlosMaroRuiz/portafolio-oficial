import { CERTIFICATIONS_DATA } from "../../data/CERTIFICATIONS_DATA";
import Text from "../../../../common/components/Text";
import type { CertificationsListProps } from "./type";

export function CertificationsList({
  certifications = CERTIFICATIONS_DATA,
  className = "",
}: CertificationsListProps) {
  return (
    <ul className={`flex flex-col gap-4 ${className}`.trim()}>
      {certifications.map((cert) => (
        <li key={cert.title} className="flex flex-col gap-0.5">
          <Text variant="subtitle" as="h3">
            {cert.title}
          </Text>
          <Text variant="caption" color="subtle">
            {cert.issuer}
          </Text>
        </li>
      ))}
    </ul>
  );
}