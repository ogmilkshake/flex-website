import type { ContentMap } from "./types";

const pl = [
  {
    heading: "1. Administrator danych",
    html: `<p>FlexWelder Hub Sp. z o.o. z siedzibą przy ul. Bojkowska 35A, 44-100 Gliwice, Polska (NIP: PL9662195817, KRS: 0001120028) pełni rolę administratora danych osobowych. Kontakt: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Zakres przetwarzanych danych",
    html: `<p>Przetwarzane dane obejmują:</p>
<ul>
<li>dane identyfikacyjne (imię, nazwisko, PESEL, data urodzenia, obywatelstwo),</li>
<li>dane kontaktowe (e-mail, telefon, adres zamieszkania),</li>
<li>dane z dokumentów tożsamości,</li>
<li>dane zawodowe (CV, historia zatrudnienia, uprawnienia spawalnicze),</li>
<li>dane techniczne (adres IP, cookies, informacje o urządzeniu).</li>
</ul>
<h3>Cele przetwarzania i podstawy prawne</h3>
<ul>
<li>świadczenie usług (art. 6 ust. 1 lit. b RODO),</li>
<li>weryfikacja tożsamości (art. 6 ust. 1 lit. b i c RODO),</li>
<li>obsługa zgłoszeń (art. 6 ust. 1 lit. a i b RODO),</li>
<li>marketing (art. 6 ust. 1 lit. a RODO — wyłącznie za zgodą),</li>
<li>obrona przed roszczeniami (art. 6 ust. 1 lit. f RODO),</li>
<li>obowiązki prawne (art. 6 ust. 1 lit. c RODO),</li>
<li>bezpieczeństwo systemów (art. 6 ust. 1 lit. f RODO).</li>
</ul>
<p>Dane ze szczególnych kategorii przetwarzane są wyłącznie za wyraźną zgodą (art. 9 ust. 2 lit. a RODO).</p>`,
  },
  {
    heading: "3. Odbiorcy danych osobowych",
    html: `<p>Dostęp do danych mają wyłącznie podmioty upoważnione, w tym:</p>
<ul>
<li>procesory danych (na podstawie umów art. 28 RODO),</li>
<li>dostawcy IT (hosting, e-mail, chmura obliczeniowa),</li>
<li>podmioty świadczące usługi prawne, księgowe i doradcze,</li>
<li>operatorzy płatności i kurierscy,</li>
<li>organy administracji publicznej (na podstawie przepisów prawa),</li>
<li>pracodawcy (tylko na podstawie działania użytkownika),</li>
<li>partnerzy edukacyjni i certyfikacyjni.</li>
</ul>
<p><strong>Transfer danych międzynarodowy</strong> odbywa się przy zabezpieczeniach zgodnych z art. 44 i nast. RODO (decyzje Komisji, standardowe klauzule umowne).</p>`,
  },
  {
    heading: "4. Prawa osoby, której dane dotyczą",
    html: `<p>Każdy ma prawo do:</p>
<ul>
<li><strong>dostępu</strong> do swoich danych,</li>
<li><strong>sprostowania</strong> danych nieprawidłowych,</li>
<li><strong>usunięcia</strong> („prawo do bycia zapomnianym”),</li>
<li><strong>ograniczenia przetwarzania</strong>,</li>
<li><strong>przenoszenia danych</strong>,</li>
<li><strong>sprzeciwu</strong> wobec przetwarzania,</li>
<li><strong>wycofania zgody</strong> w dowolnym momencie,</li>
<li><strong>skargi</strong> do Prezesa UODO (ul. Stawki 2, 00-193 Warszawa).</li>
</ul>
<p>Kontakt: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (odpowiedź w terminie maksymalnie 1 miesiąca).</p>`,
  },
  {
    heading: "5. Okres przechowywania danych",
    html: `<table>
<thead><tr><th>Rodzaj danych</th><th>Okres przechowywania</th></tr></thead>
<tbody>
<tr><td>Dane rejestracyjne / CV</td><td>przez czas trwania umowy + 6 lat</td></tr>
<tr><td>Dane księgowe</td><td>5 lat od końca roku obrotowego</td></tr>
<tr><td>Dane marketingowe</td><td>do wycofania zgody</td></tr>
<tr><td>Dane techniczne (logi, IP)</td><td>do 12 miesięcy od ostatniego logowania</td></tr>
<tr><td>Dane certyfikacyjne</td><td>zgodnie z wymogami branżowymi (5–10 lat)</td></tr>
</tbody>
</table>
<p>Po upływie terminu dane są usuwane lub anonimizowane, chyba że przepisy nakazują dalsze przechowywanie.</p>`,
  },
  {
    heading: "6. Środki bezpieczeństwa",
    html: `<h3>Zabezpieczenia techniczne</h3>
<ul>
<li>szyfrowanie SSL/TLS (HTTPS),</li>
<li>hasła złożone z cykliczną zmianą,</li>
<li>uwierzytelnianie wieloskładnikowe (MFA),</li>
<li>automatyczne wygaszanie sesji,</li>
<li>backupy zaszyfrowane,</li>
<li>monitoring logowań i operacji,</li>
<li>ograniczony dostęp do baz danych.</li>
</ul>
<h3>Środki organizacyjne</h3>
<ul>
<li>wewnętrzna polityka ochrony danych,</li>
<li>ewidencja osób upoważnionych,</li>
<li>umowy powierzenia przetwarzania (DPA),</li>
<li>szkolenia pracowników,</li>
<li>indywidualne uprawnienia dostępowe.</li>
</ul>
<h3>Naruszenia danych</h3>
<ul>
<li>dokumentowanie w Rejestrze naruszeń,</li>
<li>zgłoszenie UODO w ciągu 72 godzin,</li>
<li>informacja osoby, której dane dotyczą (jeśli wysokie ryzyko).</li>
</ul>`,
  },
  {
    heading: "7. Automatyczne podejmowanie decyzji i profilowanie",
    html: `<p>Administrator <strong>nie podejmuje decyzji</strong> opierających się wyłącznie na zautomatyzowanym przetwarzaniu (art. 22 RODO).</p>
<h3>Przyszłe zastosowania (wymagają wyraźnej zgody)</h3>
<ul>
<li>automatyczne dopasowywanie CV do ofert pracy,</li>
<li>ocena zgodności kwalifikacji,</li>
<li>analiza aktywności w celu personalizacji.</li>
</ul>
<p>Użytkownik będzie mieć prawo do informacji o algorytmie, kwestionowania decyzji i interwencji człowieka.</p>`,
  },
  {
    heading: "8. Pliki cookies i technologie śledzące",
    html: `<table>
<thead><tr><th>Typ</th><th>Cel</th><th>Okres</th><th>Zgoda</th></tr></thead>
<tbody>
<tr><td>Niezbędne</td><td>działanie strony, logowanie, sesja</td><td>do 12 miesięcy</td><td>bez zgody</td></tr>
<tr><td>Funkcjonalne</td><td>zapamiętywanie preferencji</td><td>do 6 miesięcy</td><td>wymagana</td></tr>
<tr><td>Analityczne</td><td>Google Analytics, Hotjar</td><td>do 12 miesięcy</td><td>wymagana</td></tr>
<tr><td>Marketingowe</td><td>Meta Pixel, Google Ads</td><td>do usunięcia / wycofania</td><td>wymagana</td></tr>
</tbody>
</table>
<p>Użytkownik może zmienić ustawienia cookies w przeglądarce lub w banerze cookies na stronie.</p>
<p><strong>Kontakt:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const en = [
  {
    heading: "1. Data controller",
    html: `<p>FlexWelder Hub Sp. z o.o., registered office at ul. Bojkowska 35A, 44-100 Gliwice, Poland (Tax ID: PL9662195817, Court Register: 0001120028) acts as the personal data controller. Contact: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Scope of processed data",
    html: `<p>The processed data includes:</p>
<ul>
<li>identification data (first name, last name, national ID, date of birth, citizenship),</li>
<li>contact details (e-mail, phone number, residential address),</li>
<li>data from identity documents,</li>
<li>professional data (CV, employment history, welding qualifications),</li>
<li>technical data (IP address, cookies, device information).</li>
</ul>
<h3>Processing purposes and legal bases</h3>
<ul>
<li>service provision (Art. 6(1)(b) GDPR),</li>
<li>identity verification (Art. 6(1)(b) and (c) GDPR),</li>
<li>handling enquiries (Art. 6(1)(a) and (b) GDPR),</li>
<li>marketing (Art. 6(1)(a) GDPR — only with consent),</li>
<li>defence against claims (Art. 6(1)(f) GDPR),</li>
<li>legal obligations (Art. 6(1)(c) GDPR),</li>
<li>system security (Art. 6(1)(f) GDPR).</li>
</ul>
<p>Special category data is processed solely on the basis of explicit consent (Art. 9(2)(a) GDPR).</p>`,
  },
  {
    heading: "3. Recipients of personal data",
    html: `<p>Access to data is granted only to authorised entities, including:</p>
<ul>
<li>data processors (under Art. 28 GDPR agreements),</li>
<li>IT providers (hosting, e-mail, cloud computing),</li>
<li>legal, accounting and advisory service providers,</li>
<li>payment operators and couriers,</li>
<li>public authorities (under applicable law),</li>
<li>employers (only based on user action),</li>
<li>education and certification partners.</li>
</ul>
<p><strong>International data transfer</strong> takes place with safeguards compliant with Art. 44 et seq. of the GDPR (Commission decisions, standard contractual clauses).</p>`,
  },
  {
    heading: "4. Rights of the data subject",
    html: `<p>Every person has the right to:</p>
<ul>
<li><strong>access</strong> their data,</li>
<li><strong>rectification</strong> of inaccurate data,</li>
<li><strong>erasure</strong> ("right to be forgotten"),</li>
<li><strong>restriction of processing</strong>,</li>
<li><strong>data portability</strong>,</li>
<li><strong>objection</strong> to processing,</li>
<li><strong>withdrawal of consent</strong> at any time,</li>
<li><strong>complaint</strong> to the President of the Personal Data Protection Office (UODO, ul. Stawki 2, 00-193 Warsaw, Poland).</li>
</ul>
<p>Contact: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (response within a maximum of 1 month).</p>`,
  },
  {
    heading: "5. Data retention period",
    html: `<table>
<thead><tr><th>Data type</th><th>Retention period</th></tr></thead>
<tbody>
<tr><td>Registration / CV data</td><td>during the contract term + 6 years</td></tr>
<tr><td>Accounting data</td><td>5 years from the end of the financial year</td></tr>
<tr><td>Marketing data</td><td>until consent is withdrawn</td></tr>
<tr><td>Technical data (logs, IP)</td><td>up to 12 months from the last login</td></tr>
<tr><td>Certification data</td><td>in line with industry requirements (5–10 years)</td></tr>
</tbody>
</table>
<p>After the period expires, data is deleted or anonymised, unless legal provisions require further storage.</p>`,
  },
  {
    heading: "6. Security measures",
    html: `<h3>Technical safeguards</h3>
<ul>
<li>SSL/TLS encryption (HTTPS),</li>
<li>complex passwords with periodic rotation,</li>
<li>multi-factor authentication (MFA),</li>
<li>automatic session timeout,</li>
<li>encrypted backups,</li>
<li>monitoring of logins and operations,</li>
<li>restricted database access.</li>
</ul>
<h3>Organisational measures</h3>
<ul>
<li>internal data protection policy,</li>
<li>register of authorised persons,</li>
<li>data processing agreements (DPA),</li>
<li>employee training,</li>
<li>individual access permissions.</li>
</ul>
<h3>Data breaches</h3>
<ul>
<li>documented in the breach register,</li>
<li>reported to UODO within 72 hours,</li>
<li>information provided to the data subject (if high risk).</li>
</ul>`,
  },
  {
    heading: "7. Automated decision-making and profiling",
    html: `<p>The controller <strong>does not make decisions</strong> based solely on automated processing (Art. 22 GDPR).</p>
<h3>Future applications (require explicit consent)</h3>
<ul>
<li>automatic matching of CVs to job offers,</li>
<li>assessment of qualification fit,</li>
<li>activity analysis for personalisation purposes.</li>
</ul>
<p>The user will have the right to information about the algorithm, to challenge decisions and to human intervention.</p>`,
  },
  {
    heading: "8. Cookies and tracking technologies",
    html: `<table>
<thead><tr><th>Type</th><th>Purpose</th><th>Duration</th><th>Consent</th></tr></thead>
<tbody>
<tr><td>Essential</td><td>site operation, login, session</td><td>up to 12 months</td><td>not required</td></tr>
<tr><td>Functional</td><td>remembering preferences</td><td>up to 6 months</td><td>required</td></tr>
<tr><td>Analytical</td><td>Google Analytics, Hotjar</td><td>up to 12 months</td><td>required</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>until removed / withdrawn</td><td>required</td></tr>
</tbody>
</table>
<p>The user can change cookie settings in the browser or in the cookie banner on the site.</p>
<p><strong>Contact:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const de = [
  {
    heading: "1. Verantwortlicher",
    html: `<p>FlexWelder Hub Sp. z o.o. mit Sitz in ul. Bojkowska 35A, 44-100 Gliwice, Polen (Steuernummer: PL9662195817, Handelsregister: 0001120028) ist der Verantwortliche für die Verarbeitung personenbezogener Daten. Kontakt: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Umfang der verarbeiteten Daten",
    html: `<p>Die verarbeiteten Daten umfassen:</p>
<ul>
<li>Identifikationsdaten (Vorname, Nachname, nationale Kennnummer, Geburtsdatum, Staatsangehörigkeit),</li>
<li>Kontaktdaten (E-Mail, Telefon, Wohnadresse),</li>
<li>Daten aus Ausweisdokumenten,</li>
<li>berufliche Daten (Lebenslauf, Beschäftigungshistorie, Schweißqualifikationen),</li>
<li>technische Daten (IP-Adresse, Cookies, Geräteinformationen).</li>
</ul>
<h3>Verarbeitungszwecke und Rechtsgrundlagen</h3>
<ul>
<li>Erbringung von Dienstleistungen (Art. 6 Abs. 1 Buchst. b DSGVO),</li>
<li>Identitätsprüfung (Art. 6 Abs. 1 Buchst. b und c DSGVO),</li>
<li>Bearbeitung von Anfragen (Art. 6 Abs. 1 Buchst. a und b DSGVO),</li>
<li>Marketing (Art. 6 Abs. 1 Buchst. a DSGVO — nur mit Einwilligung),</li>
<li>Verteidigung gegen Ansprüche (Art. 6 Abs. 1 Buchst. f DSGVO),</li>
<li>rechtliche Verpflichtungen (Art. 6 Abs. 1 Buchst. c DSGVO),</li>
<li>Systemsicherheit (Art. 6 Abs. 1 Buchst. f DSGVO).</li>
</ul>
<p>Daten besonderer Kategorien werden ausschließlich auf Grundlage einer ausdrücklichen Einwilligung verarbeitet (Art. 9 Abs. 2 Buchst. a DSGVO).</p>`,
  },
  {
    heading: "3. Empfänger personenbezogener Daten",
    html: `<p>Zugriff auf die Daten erhalten ausschließlich befugte Stellen, darunter:</p>
<ul>
<li>Auftragsverarbeiter (auf Grundlage von Verträgen nach Art. 28 DSGVO),</li>
<li>IT-Dienstleister (Hosting, E-Mail, Cloud-Computing),</li>
<li>Anbieter von Rechts-, Buchhaltungs- und Beratungsdienstleistungen,</li>
<li>Zahlungsdienstleister und Kurierdienste,</li>
<li>Behörden (auf Grundlage gesetzlicher Bestimmungen),</li>
<li>Arbeitgeber (nur auf Veranlassung des Nutzers),</li>
<li>Bildungs- und Zertifizierungspartner.</li>
</ul>
<p><strong>Internationale Datenübermittlung</strong> erfolgt mit Schutzmaßnahmen gemäß Art. 44 ff. DSGVO (Beschlüsse der Kommission, Standardvertragsklauseln).</p>`,
  },
  {
    heading: "4. Rechte der betroffenen Person",
    html: `<p>Jede Person hat das Recht auf:</p>
<ul>
<li><strong>Auskunft</strong> über die eigenen Daten,</li>
<li><strong>Berichtigung</strong> unrichtiger Daten,</li>
<li><strong>Löschung</strong> („Recht auf Vergessenwerden“),</li>
<li><strong>Einschränkung der Verarbeitung</strong>,</li>
<li><strong>Datenübertragbarkeit</strong>,</li>
<li><strong>Widerspruch</strong> gegen die Verarbeitung,</li>
<li><strong>Widerruf der Einwilligung</strong> jederzeit,</li>
<li><strong>Beschwerde</strong> beim Präsidenten der Datenschutzbehörde (UODO, ul. Stawki 2, 00-193 Warschau, Polen).</li>
</ul>
<p>Kontakt: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (Antwort innerhalb von maximal 1 Monat).</p>`,
  },
  {
    heading: "5. Speicherdauer",
    html: `<table>
<thead><tr><th>Datenart</th><th>Speicherdauer</th></tr></thead>
<tbody>
<tr><td>Registrierungs-/Lebenslaufdaten</td><td>Vertragsdauer + 6 Jahre</td></tr>
<tr><td>Buchhaltungsdaten</td><td>5 Jahre ab Ende des Geschäftsjahres</td></tr>
<tr><td>Marketingdaten</td><td>bis zum Widerruf der Einwilligung</td></tr>
<tr><td>Technische Daten (Logs, IP)</td><td>bis zu 12 Monate ab letztem Login</td></tr>
<tr><td>Zertifizierungsdaten</td><td>gemäß Branchenvorgaben (5–10 Jahre)</td></tr>
</tbody>
</table>
<p>Nach Ablauf der Frist werden die Daten gelöscht oder anonymisiert, sofern keine gesetzlichen Vorschriften eine weitere Speicherung verlangen.</p>`,
  },
  {
    heading: "6. Sicherheitsmaßnahmen",
    html: `<h3>Technische Schutzmaßnahmen</h3>
<ul>
<li>SSL/TLS-Verschlüsselung (HTTPS),</li>
<li>komplexe Passwörter mit regelmäßigem Wechsel,</li>
<li>Mehrfaktor-Authentifizierung (MFA),</li>
<li>automatisches Sitzungsende,</li>
<li>verschlüsselte Backups,</li>
<li>Überwachung von Anmeldungen und Vorgängen,</li>
<li>eingeschränkter Datenbankzugriff.</li>
</ul>
<h3>Organisatorische Maßnahmen</h3>
<ul>
<li>interne Datenschutzrichtlinie,</li>
<li>Verzeichnis befugter Personen,</li>
<li>Auftragsverarbeitungsverträge (AVV),</li>
<li>Mitarbeiterschulungen,</li>
<li>individuelle Zugriffsrechte.</li>
</ul>
<h3>Datenschutzverletzungen</h3>
<ul>
<li>Dokumentation im Verletzungsregister,</li>
<li>Meldung an UODO innerhalb von 72 Stunden,</li>
<li>Information der betroffenen Person (bei hohem Risiko).</li>
</ul>`,
  },
  {
    heading: "7. Automatisierte Entscheidungsfindung und Profiling",
    html: `<p>Der Verantwortliche <strong>trifft keine Entscheidungen</strong>, die ausschließlich auf einer automatisierten Verarbeitung beruhen (Art. 22 DSGVO).</p>
<h3>Künftige Anwendungen (erfordern ausdrückliche Einwilligung)</h3>
<ul>
<li>automatischer Abgleich von Lebensläufen mit Stellenangeboten,</li>
<li>Bewertung der Eignung der Qualifikationen,</li>
<li>Aktivitätsanalyse zu Personalisierungszwecken.</li>
</ul>
<p>Der Nutzer hat das Recht auf Information über den Algorithmus, Anfechtung der Entscheidung und menschliches Eingreifen.</p>`,
  },
  {
    heading: "8. Cookies und Tracking-Technologien",
    html: `<table>
<thead><tr><th>Typ</th><th>Zweck</th><th>Dauer</th><th>Einwilligung</th></tr></thead>
<tbody>
<tr><td>Notwendig</td><td>Betrieb der Website, Login, Sitzung</td><td>bis zu 12 Monate</td><td>nicht erforderlich</td></tr>
<tr><td>Funktional</td><td>Speicherung von Präferenzen</td><td>bis zu 6 Monate</td><td>erforderlich</td></tr>
<tr><td>Analyse</td><td>Google Analytics, Hotjar</td><td>bis zu 12 Monate</td><td>erforderlich</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>bis zur Löschung / zum Widerruf</td><td>erforderlich</td></tr>
</tbody>
</table>
<p>Der Nutzer kann die Cookie-Einstellungen im Browser oder im Cookie-Banner auf der Website ändern.</p>
<p><strong>Kontakt:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const fr = [
  {
    heading: "1. Responsable du traitement",
    html: `<p>FlexWelder Hub Sp. z o.o., dont le siège social est situé ul. Bojkowska 35A, 44-100 Gliwice, Pologne (NIF : PL9662195817, RC : 0001120028), agit en qualité de responsable du traitement des données personnelles. Contact : <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Champ des données traitées",
    html: `<p>Les données traitées comprennent :</p>
<ul>
<li>données d’identification (prénom, nom, numéro national, date de naissance, nationalité),</li>
<li>coordonnées (e-mail, téléphone, adresse de résidence),</li>
<li>données issues des pièces d’identité,</li>
<li>données professionnelles (CV, historique d’emploi, qualifications de soudage),</li>
<li>données techniques (adresse IP, cookies, informations sur l’appareil).</li>
</ul>
<h3>Finalités du traitement et bases légales</h3>
<ul>
<li>fourniture des services (art. 6, 1, b RGPD),</li>
<li>vérification d’identité (art. 6, 1, b et c RGPD),</li>
<li>traitement des demandes (art. 6, 1, a et b RGPD),</li>
<li>marketing (art. 6, 1, a RGPD — uniquement avec consentement),</li>
<li>défense contre les réclamations (art. 6, 1, f RGPD),</li>
<li>obligations légales (art. 6, 1, c RGPD),</li>
<li>sécurité des systèmes (art. 6, 1, f RGPD).</li>
</ul>
<p>Les catégories particulières de données ne sont traitées que sur la base d’un consentement explicite (art. 9, 2, a RGPD).</p>`,
  },
  {
    heading: "3. Destinataires des données personnelles",
    html: `<p>Seules les entités autorisées ont accès aux données, notamment :</p>
<ul>
<li>sous-traitants (sur la base d’accords art. 28 RGPD),</li>
<li>prestataires informatiques (hébergement, e-mail, cloud),</li>
<li>prestataires juridiques, comptables et de conseil,</li>
<li>opérateurs de paiement et services de courrier,</li>
<li>autorités administratives (sur la base de la loi applicable),</li>
<li>employeurs (uniquement sur action de l’utilisateur),</li>
<li>partenaires de formation et de certification.</li>
</ul>
<p><strong>Le transfert international de données</strong> s’effectue avec les garanties prévues aux art. 44 et suivants du RGPD (décisions de la Commission, clauses contractuelles types).</p>`,
  },
  {
    heading: "4. Droits de la personne concernée",
    html: `<p>Toute personne dispose du droit :</p>
<ul>
<li>d’<strong>accès</strong> à ses données,</li>
<li>de <strong>rectification</strong> des données inexactes,</li>
<li>d’<strong>effacement</strong> (« droit à l’oubli »),</li>
<li>de <strong>limitation du traitement</strong>,</li>
<li>à la <strong>portabilité des données</strong>,</li>
<li>d’<strong>opposition</strong> au traitement,</li>
<li>de <strong>retrait du consentement</strong> à tout moment,</li>
<li>d’introduire une <strong>réclamation</strong> auprès du Président de l’UODO (ul. Stawki 2, 00-193 Varsovie, Pologne).</li>
</ul>
<p>Contact : <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (réponse dans un délai maximal d’un mois).</p>`,
  },
  {
    heading: "5. Durée de conservation des données",
    html: `<table>
<thead><tr><th>Type de données</th><th>Durée de conservation</th></tr></thead>
<tbody>
<tr><td>Données d’inscription / CV</td><td>durée du contrat + 6 ans</td></tr>
<tr><td>Données comptables</td><td>5 ans à compter de la fin de l’exercice</td></tr>
<tr><td>Données marketing</td><td>jusqu’au retrait du consentement</td></tr>
<tr><td>Données techniques (logs, IP)</td><td>jusqu’à 12 mois après la dernière connexion</td></tr>
<tr><td>Données de certification</td><td>conformément aux exigences sectorielles (5 à 10 ans)</td></tr>
</tbody>
</table>
<p>À l’expiration du délai, les données sont supprimées ou anonymisées, sauf obligation légale de conservation.</p>`,
  },
  {
    heading: "6. Mesures de sécurité",
    html: `<h3>Mesures techniques</h3>
<ul>
<li>chiffrement SSL/TLS (HTTPS),</li>
<li>mots de passe complexes avec rotation périodique,</li>
<li>authentification multi-facteurs (MFA),</li>
<li>expiration automatique de session,</li>
<li>sauvegardes chiffrées,</li>
<li>surveillance des connexions et opérations,</li>
<li>accès restreint aux bases de données.</li>
</ul>
<h3>Mesures organisationnelles</h3>
<ul>
<li>politique interne de protection des données,</li>
<li>registre des personnes autorisées,</li>
<li>contrats de sous-traitance (DPA),</li>
<li>formation du personnel,</li>
<li>droits d’accès individuels.</li>
</ul>
<h3>Violations de données</h3>
<ul>
<li>documentation dans le registre des violations,</li>
<li>notification à l’UODO dans les 72 heures,</li>
<li>information de la personne concernée (en cas de risque élevé).</li>
</ul>`,
  },
  {
    heading: "7. Décisions automatisées et profilage",
    html: `<p>Le responsable <strong>ne prend pas de décisions</strong> fondées exclusivement sur un traitement automatisé (art. 22 RGPD).</p>
<h3>Applications futures (nécessitent un consentement explicite)</h3>
<ul>
<li>mise en correspondance automatique des CV avec les offres,</li>
<li>évaluation de l’adéquation des qualifications,</li>
<li>analyse de l’activité à des fins de personnalisation.</li>
</ul>
<p>L’utilisateur disposera d’un droit à l’information sur l’algorithme, à contester la décision et à l’intervention humaine.</p>`,
  },
  {
    heading: "8. Cookies et technologies de suivi",
    html: `<table>
<thead><tr><th>Type</th><th>Finalité</th><th>Durée</th><th>Consentement</th></tr></thead>
<tbody>
<tr><td>Essentiels</td><td>fonctionnement du site, connexion, session</td><td>jusqu’à 12 mois</td><td>non requis</td></tr>
<tr><td>Fonctionnels</td><td>mémorisation des préférences</td><td>jusqu’à 6 mois</td><td>requis</td></tr>
<tr><td>Analytiques</td><td>Google Analytics, Hotjar</td><td>jusqu’à 12 mois</td><td>requis</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>jusqu’à suppression / retrait</td><td>requis</td></tr>
</tbody>
</table>
<p>L’utilisateur peut modifier les paramètres des cookies dans le navigateur ou via la bannière de cookies du site.</p>
<p><strong>Contact :</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const es = [
  {
    heading: "1. Responsable del tratamiento",
    html: `<p>FlexWelder Hub Sp. z o.o., con domicilio social en ul. Bojkowska 35A, 44-100 Gliwice, Polonia (NIF: PL9662195817, Registro Mercantil: 0001120028), actúa como responsable del tratamiento de los datos personales. Contacto: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Ámbito de los datos tratados",
    html: `<p>Los datos tratados incluyen:</p>
<ul>
<li>datos de identificación (nombre, apellidos, DNI/NIE, fecha de nacimiento, nacionalidad),</li>
<li>datos de contacto (correo electrónico, teléfono, domicilio),</li>
<li>datos de los documentos de identidad,</li>
<li>datos profesionales (CV, historial laboral, cualificaciones de soldadura),</li>
<li>datos técnicos (dirección IP, cookies, información del dispositivo).</li>
</ul>
<h3>Finalidades del tratamiento y bases jurídicas</h3>
<ul>
<li>prestación de servicios (art. 6.1.b RGPD),</li>
<li>verificación de identidad (art. 6.1.b y c RGPD),</li>
<li>gestión de consultas (art. 6.1.a y b RGPD),</li>
<li>marketing (art. 6.1.a RGPD — únicamente con consentimiento),</li>
<li>defensa frente a reclamaciones (art. 6.1.f RGPD),</li>
<li>obligaciones legales (art. 6.1.c RGPD),</li>
<li>seguridad de los sistemas (art. 6.1.f RGPD).</li>
</ul>
<p>Las categorías especiales de datos solo se tratan con consentimiento explícito (art. 9.2.a RGPD).</p>`,
  },
  {
    heading: "3. Destinatarios de los datos personales",
    html: `<p>Solo tienen acceso a los datos las entidades autorizadas, incluidas:</p>
<ul>
<li>encargados del tratamiento (en virtud de contratos del art. 28 RGPD),</li>
<li>proveedores de TI (alojamiento, correo electrónico, computación en la nube),</li>
<li>prestadores de servicios jurídicos, contables y de asesoramiento,</li>
<li>operadores de pago y mensajería,</li>
<li>autoridades públicas (en virtud de la ley aplicable),</li>
<li>empresas (solo a iniciativa del usuario),</li>
<li>socios educativos y de certificación.</li>
</ul>
<p><strong>Las transferencias internacionales</strong> se realizan con las garantías previstas en los art. 44 y ss. RGPD (decisiones de la Comisión, cláusulas contractuales tipo).</p>`,
  },
  {
    heading: "4. Derechos del interesado",
    html: `<p>Toda persona tiene derecho a:</p>
<ul>
<li><strong>acceso</strong> a sus datos,</li>
<li><strong>rectificación</strong> de datos inexactos,</li>
<li><strong>supresión</strong> («derecho al olvido»),</li>
<li><strong>limitación del tratamiento</strong>,</li>
<li><strong>portabilidad de los datos</strong>,</li>
<li><strong>oposición</strong> al tratamiento,</li>
<li><strong>retirar el consentimiento</strong> en cualquier momento,</li>
<li>presentar una <strong>reclamación</strong> ante el Presidente de la UODO (ul. Stawki 2, 00-193 Varsovia, Polonia).</li>
</ul>
<p>Contacto: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (respuesta en un plazo máximo de 1 mes).</p>`,
  },
  {
    heading: "5. Plazo de conservación",
    html: `<table>
<thead><tr><th>Tipo de datos</th><th>Plazo de conservación</th></tr></thead>
<tbody>
<tr><td>Datos de registro / CV</td><td>duración del contrato + 6 años</td></tr>
<tr><td>Datos contables</td><td>5 años desde el cierre del ejercicio</td></tr>
<tr><td>Datos de marketing</td><td>hasta la retirada del consentimiento</td></tr>
<tr><td>Datos técnicos (logs, IP)</td><td>hasta 12 meses desde el último inicio de sesión</td></tr>
<tr><td>Datos de certificación</td><td>según los requisitos sectoriales (5–10 años)</td></tr>
</tbody>
</table>
<p>Transcurrido el plazo, los datos se eliminan o anonimizan, salvo obligación legal de conservación.</p>`,
  },
  {
    heading: "6. Medidas de seguridad",
    html: `<h3>Medidas técnicas</h3>
<ul>
<li>cifrado SSL/TLS (HTTPS),</li>
<li>contraseñas complejas con rotación periódica,</li>
<li>autenticación multifactor (MFA),</li>
<li>expiración automática de sesión,</li>
<li>copias de seguridad cifradas,</li>
<li>monitorización de accesos y operaciones,</li>
<li>acceso restringido a bases de datos.</li>
</ul>
<h3>Medidas organizativas</h3>
<ul>
<li>política interna de protección de datos,</li>
<li>registro de personas autorizadas,</li>
<li>contratos de encargado de tratamiento (DPA),</li>
<li>formación del personal,</li>
<li>derechos de acceso individuales.</li>
</ul>
<h3>Brechas de seguridad</h3>
<ul>
<li>documentación en el registro de incidentes,</li>
<li>notificación a la UODO en 72 horas,</li>
<li>comunicación al interesado (en caso de alto riesgo).</li>
</ul>`,
  },
  {
    heading: "7. Decisiones automatizadas y elaboración de perfiles",
    html: `<p>El responsable <strong>no adopta decisiones</strong> basadas únicamente en un tratamiento automatizado (art. 22 RGPD).</p>
<h3>Aplicaciones futuras (requieren consentimiento explícito)</h3>
<ul>
<li>emparejamiento automático de CV con ofertas,</li>
<li>evaluación de la adecuación de las cualificaciones,</li>
<li>análisis de la actividad con fines de personalización.</li>
</ul>
<p>El usuario tendrá derecho a información sobre el algoritmo, a impugnar la decisión y a la intervención humana.</p>`,
  },
  {
    heading: "8. Cookies y tecnologías de seguimiento",
    html: `<table>
<thead><tr><th>Tipo</th><th>Finalidad</th><th>Duración</th><th>Consentimiento</th></tr></thead>
<tbody>
<tr><td>Esenciales</td><td>funcionamiento del sitio, inicio de sesión, sesión</td><td>hasta 12 meses</td><td>no requerido</td></tr>
<tr><td>Funcionales</td><td>recordar preferencias</td><td>hasta 6 meses</td><td>requerido</td></tr>
<tr><td>Analíticas</td><td>Google Analytics, Hotjar</td><td>hasta 12 meses</td><td>requerido</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>hasta supresión / retirada</td><td>requerido</td></tr>
</tbody>
</table>
<p>El usuario puede modificar las cookies en el navegador o en el banner de cookies del sitio.</p>
<p><strong>Contacto:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const it = [
  {
    heading: "1. Titolare del trattamento",
    html: `<p>FlexWelder Hub Sp. z o.o., con sede in ul. Bojkowska 35A, 44-100 Gliwice, Polonia (Codice fiscale: PL9662195817, Registro delle imprese: 0001120028) è il titolare del trattamento dei dati personali. Contatto: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Ambito dei dati trattati",
    html: `<p>I dati trattati comprendono:</p>
<ul>
<li>dati identificativi (nome, cognome, codice fiscale, data di nascita, cittadinanza),</li>
<li>recapiti (e-mail, telefono, indirizzo di residenza),</li>
<li>dati provenienti dai documenti di identità,</li>
<li>dati professionali (CV, storico lavorativo, qualifiche di saldatura),</li>
<li>dati tecnici (indirizzo IP, cookie, informazioni sul dispositivo).</li>
</ul>
<h3>Finalità del trattamento e basi giuridiche</h3>
<ul>
<li>erogazione dei servizi (art. 6, par. 1, lett. b GDPR),</li>
<li>verifica dell’identità (art. 6, par. 1, lett. b e c GDPR),</li>
<li>gestione delle richieste (art. 6, par. 1, lett. a e b GDPR),</li>
<li>marketing (art. 6, par. 1, lett. a GDPR — solo con consenso),</li>
<li>difesa da reclami (art. 6, par. 1, lett. f GDPR),</li>
<li>obblighi di legge (art. 6, par. 1, lett. c GDPR),</li>
<li>sicurezza dei sistemi (art. 6, par. 1, lett. f GDPR).</li>
</ul>
<p>I dati appartenenti a categorie particolari sono trattati esclusivamente con consenso esplicito (art. 9, par. 2, lett. a GDPR).</p>`,
  },
  {
    heading: "3. Destinatari dei dati personali",
    html: `<p>L’accesso ai dati è riservato a soggetti autorizzati, tra cui:</p>
<ul>
<li>responsabili del trattamento (sulla base di accordi ex art. 28 GDPR),</li>
<li>fornitori IT (hosting, e-mail, cloud computing),</li>
<li>fornitori di servizi legali, contabili e di consulenza,</li>
<li>operatori di pagamento e corrieri,</li>
<li>autorità pubbliche (in base alla legge applicabile),</li>
<li>datori di lavoro (solo su iniziativa dell’utente),</li>
<li>partner formativi e di certificazione.</li>
</ul>
<p><strong>I trasferimenti internazionali di dati</strong> avvengono con le garanzie previste dagli artt. 44 e segg. del GDPR (decisioni della Commissione, clausole contrattuali tipo).</p>`,
  },
  {
    heading: "4. Diritti dell’interessato",
    html: `<p>Ogni persona ha diritto a:</p>
<ul>
<li><strong>accesso</strong> ai propri dati,</li>
<li><strong>rettifica</strong> di dati inesatti,</li>
<li><strong>cancellazione</strong> («diritto all’oblio»),</li>
<li><strong>limitazione del trattamento</strong>,</li>
<li><strong>portabilità dei dati</strong>,</li>
<li><strong>opposizione</strong> al trattamento,</li>
<li><strong>revoca del consenso</strong> in qualsiasi momento,</li>
<li>presentare un <strong>reclamo</strong> al Presidente dell’UODO (ul. Stawki 2, 00-193 Varsavia, Polonia).</li>
</ul>
<p>Contatto: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (risposta entro 1 mese).</p>`,
  },
  {
    heading: "5. Periodo di conservazione",
    html: `<table>
<thead><tr><th>Tipo di dati</th><th>Periodo di conservazione</th></tr></thead>
<tbody>
<tr><td>Dati di registrazione / CV</td><td>durata del contratto + 6 anni</td></tr>
<tr><td>Dati contabili</td><td>5 anni dalla fine dell’esercizio</td></tr>
<tr><td>Dati di marketing</td><td>fino alla revoca del consenso</td></tr>
<tr><td>Dati tecnici (log, IP)</td><td>fino a 12 mesi dall’ultimo accesso</td></tr>
<tr><td>Dati di certificazione</td><td>secondo i requisiti settoriali (5–10 anni)</td></tr>
</tbody>
</table>
<p>Trascorso il termine, i dati sono cancellati o anonimizzati, salvo obblighi di conservazione previsti dalla legge.</p>`,
  },
  {
    heading: "6. Misure di sicurezza",
    html: `<h3>Misure tecniche</h3>
<ul>
<li>crittografia SSL/TLS (HTTPS),</li>
<li>password complesse con rotazione periodica,</li>
<li>autenticazione a più fattori (MFA),</li>
<li>scadenza automatica della sessione,</li>
<li>backup cifrati,</li>
<li>monitoraggio degli accessi e delle operazioni,</li>
<li>accesso limitato ai database.</li>
</ul>
<h3>Misure organizzative</h3>
<ul>
<li>politica interna di protezione dei dati,</li>
<li>registro delle persone autorizzate,</li>
<li>contratti di nomina a responsabile (DPA),</li>
<li>formazione del personale,</li>
<li>diritti di accesso individuali.</li>
</ul>
<h3>Violazioni dei dati</h3>
<ul>
<li>documentazione nel registro delle violazioni,</li>
<li>notifica all’UODO entro 72 ore,</li>
<li>comunicazione all’interessato (in caso di rischio elevato).</li>
</ul>`,
  },
  {
    heading: "7. Decisioni automatizzate e profilazione",
    html: `<p>Il titolare <strong>non assume decisioni</strong> basate unicamente su un trattamento automatizzato (art. 22 GDPR).</p>
<h3>Applicazioni future (richiedono consenso esplicito)</h3>
<ul>
<li>abbinamento automatico dei CV alle offerte,</li>
<li>valutazione della congruità delle qualifiche,</li>
<li>analisi dell’attività a fini di personalizzazione.</li>
</ul>
<p>L’utente avrà diritto all’informazione sull’algoritmo, alla contestazione della decisione e all’intervento umano.</p>`,
  },
  {
    heading: "8. Cookie e tecnologie di tracciamento",
    html: `<table>
<thead><tr><th>Tipo</th><th>Finalità</th><th>Durata</th><th>Consenso</th></tr></thead>
<tbody>
<tr><td>Essenziali</td><td>funzionamento del sito, login, sessione</td><td>fino a 12 mesi</td><td>non richiesto</td></tr>
<tr><td>Funzionali</td><td>memorizzazione delle preferenze</td><td>fino a 6 mesi</td><td>richiesto</td></tr>
<tr><td>Analitici</td><td>Google Analytics, Hotjar</td><td>fino a 12 mesi</td><td>richiesto</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>fino a rimozione / revoca</td><td>richiesto</td></tr>
</tbody>
</table>
<p>L’utente può modificare le impostazioni dei cookie nel browser o nel banner sul sito.</p>
<p><strong>Contatto:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const nl = [
  {
    heading: "1. Verwerkingsverantwoordelijke",
    html: `<p>FlexWelder Hub Sp. z o.o., gevestigd te ul. Bojkowska 35A, 44-100 Gliwice, Polen (BTW: PL9662195817, Handelsregister: 0001120028), treedt op als verwerkingsverantwoordelijke voor persoonsgegevens. Contact: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Omvang van de verwerkte gegevens",
    html: `<p>De verwerkte gegevens omvatten:</p>
<ul>
<li>identificatiegegevens (voornaam, achternaam, nationaal ID, geboortedatum, nationaliteit),</li>
<li>contactgegevens (e-mail, telefoon, adres),</li>
<li>gegevens uit identiteitsdocumenten,</li>
<li>professionele gegevens (CV, arbeidsverleden, lasdiploma’s),</li>
<li>technische gegevens (IP-adres, cookies, apparaatinformatie).</li>
</ul>
<h3>Doeleinden van de verwerking en rechtsgrondslagen</h3>
<ul>
<li>dienstverlening (art. 6, lid 1, onder b AVG),</li>
<li>identiteitsverificatie (art. 6, lid 1, onder b en c AVG),</li>
<li>afhandeling van vragen (art. 6, lid 1, onder a en b AVG),</li>
<li>marketing (art. 6, lid 1, onder a AVG — uitsluitend met toestemming),</li>
<li>verweer tegen vorderingen (art. 6, lid 1, onder f AVG),</li>
<li>wettelijke verplichtingen (art. 6, lid 1, onder c AVG),</li>
<li>systeembeveiliging (art. 6, lid 1, onder f AVG).</li>
</ul>
<p>Bijzondere categorieën van gegevens worden uitsluitend op basis van uitdrukkelijke toestemming verwerkt (art. 9, lid 2, onder a AVG).</p>`,
  },
  {
    heading: "3. Ontvangers van persoonsgegevens",
    html: `<p>Toegang tot de gegevens hebben uitsluitend bevoegde partijen, waaronder:</p>
<ul>
<li>verwerkers (op basis van overeenkomsten conform art. 28 AVG),</li>
<li>IT-leveranciers (hosting, e-mail, cloud),</li>
<li>juridische, boekhoudkundige en advieskantoren,</li>
<li>betalings- en koeriersdiensten,</li>
<li>overheidsinstanties (op basis van toepasselijke wet),</li>
<li>werkgevers (alleen op verzoek van de gebruiker),</li>
<li>opleidings- en certificeringspartners.</li>
</ul>
<p><strong>Internationale gegevensoverdracht</strong> vindt plaats met waarborgen conform art. 44 e.v. AVG (besluiten van de Commissie, modelcontractbepalingen).</p>`,
  },
  {
    heading: "4. Rechten van de betrokkene",
    html: `<p>Iedere persoon heeft recht op:</p>
<ul>
<li><strong>inzage</strong> in de eigen gegevens,</li>
<li><strong>rectificatie</strong> van onjuiste gegevens,</li>
<li><strong>verwijdering</strong> („recht om vergeten te worden”),</li>
<li><strong>beperking van de verwerking</strong>,</li>
<li><strong>gegevensoverdraagbaarheid</strong>,</li>
<li><strong>bezwaar</strong> tegen de verwerking,</li>
<li><strong>intrekking van de toestemming</strong> op elk moment,</li>
<li><strong>klacht</strong> bij de Voorzitter van de UODO (ul. Stawki 2, 00-193 Warschau, Polen).</li>
</ul>
<p>Contact: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (antwoord binnen maximaal 1 maand).</p>`,
  },
  {
    heading: "5. Bewaartermijn",
    html: `<table>
<thead><tr><th>Type gegevens</th><th>Bewaartermijn</th></tr></thead>
<tbody>
<tr><td>Registratie- / CV-gegevens</td><td>looptijd van de overeenkomst + 6 jaar</td></tr>
<tr><td>Boekhoudgegevens</td><td>5 jaar na afloop van het boekjaar</td></tr>
<tr><td>Marketinggegevens</td><td>tot intrekking van de toestemming</td></tr>
<tr><td>Technische gegevens (logs, IP)</td><td>tot 12 maanden na de laatste login</td></tr>
<tr><td>Certificeringsgegevens</td><td>conform brancheregels (5–10 jaar)</td></tr>
</tbody>
</table>
<p>Na het verstrijken van de termijn worden de gegevens verwijderd of geanonimiseerd, tenzij de wet langer bewaren voorschrijft.</p>`,
  },
  {
    heading: "6. Beveiligingsmaatregelen",
    html: `<h3>Technische maatregelen</h3>
<ul>
<li>SSL/TLS-versleuteling (HTTPS),</li>
<li>complexe wachtwoorden met periodieke rotatie,</li>
<li>multifactorauthenticatie (MFA),</li>
<li>automatische sessie-time-out,</li>
<li>versleutelde back-ups,</li>
<li>monitoring van logins en handelingen,</li>
<li>beperkte database-toegang.</li>
</ul>
<h3>Organisatorische maatregelen</h3>
<ul>
<li>intern gegevensbeschermingsbeleid,</li>
<li>register van bevoegde personen,</li>
<li>verwerkersovereenkomsten (DPA),</li>
<li>training van medewerkers,</li>
<li>individuele toegangsrechten.</li>
</ul>
<h3>Datalekken</h3>
<ul>
<li>documentatie in het lekkenregister,</li>
<li>melding aan UODO binnen 72 uur,</li>
<li>informatie aan de betrokkene (bij hoog risico).</li>
</ul>`,
  },
  {
    heading: "7. Geautomatiseerde besluitvorming en profilering",
    html: `<p>De verwerkingsverantwoordelijke <strong>neemt geen besluiten</strong> die uitsluitend op geautomatiseerde verwerking zijn gebaseerd (art. 22 AVG).</p>
<h3>Toekomstige toepassingen (vereisen uitdrukkelijke toestemming)</h3>
<ul>
<li>automatische matching van CV’s met vacatures,</li>
<li>beoordeling van geschiktheid van kwalificaties,</li>
<li>activiteitenanalyse voor personalisatie.</li>
</ul>
<p>De gebruiker heeft recht op informatie over het algoritme, op betwisting van het besluit en op menselijke tussenkomst.</p>`,
  },
  {
    heading: "8. Cookies en trackingtechnologieën",
    html: `<table>
<thead><tr><th>Type</th><th>Doel</th><th>Duur</th><th>Toestemming</th></tr></thead>
<tbody>
<tr><td>Essentieel</td><td>werking van de site, login, sessie</td><td>tot 12 maanden</td><td>niet vereist</td></tr>
<tr><td>Functioneel</td><td>onthouden van voorkeuren</td><td>tot 6 maanden</td><td>vereist</td></tr>
<tr><td>Analytisch</td><td>Google Analytics, Hotjar</td><td>tot 12 maanden</td><td>vereist</td></tr>
<tr><td>Marketing</td><td>Meta Pixel, Google Ads</td><td>tot verwijdering / intrekking</td><td>vereist</td></tr>
</tbody>
</table>
<p>De gebruiker kan de cookie-instellingen wijzigen in de browser of via de cookiebanner op de site.</p>
<p><strong>Contact:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const uk = [
  {
    heading: "1. Розпорядник даних",
    html: `<p>FlexWelder Hub Sp. z o.o., юридична адреса: ul. Bojkowska 35A, 44-100 Gliwice, Польща (ІПН: PL9662195817, Реєстр: 0001120028), є розпорядником персональних даних. Контакт: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Обсяг оброблюваних даних",
    html: `<p>Оброблювані дані охоплюють:</p>
<ul>
<li>ідентифікаційні дані (ім’я, прізвище, національний номер, дата народження, громадянство),</li>
<li>контактні дані (e-mail, телефон, адреса проживання),</li>
<li>дані з документів, що посвідчують особу,</li>
<li>професійні дані (CV, історія працевлаштування, зварювальні кваліфікації),</li>
<li>технічні дані (IP-адреса, файли cookies, інформація про пристрій).</li>
</ul>
<h3>Цілі обробки та правові підстави</h3>
<ul>
<li>надання послуг (ст. 6 п. 1 літ. b GDPR),</li>
<li>перевірка особи (ст. 6 п. 1 літ. b і c GDPR),</li>
<li>обробка звернень (ст. 6 п. 1 літ. a і b GDPR),</li>
<li>маркетинг (ст. 6 п. 1 літ. a GDPR — лише за згодою),</li>
<li>захист від претензій (ст. 6 п. 1 літ. f GDPR),</li>
<li>законодавчі обов’язки (ст. 6 п. 1 літ. c GDPR),</li>
<li>безпека систем (ст. 6 п. 1 літ. f GDPR).</li>
</ul>
<p>Спеціальні категорії даних обробляються виключно за прямою згодою (ст. 9 п. 2 літ. a GDPR).</p>`,
  },
  {
    heading: "3. Одержувачі персональних даних",
    html: `<p>Доступ до даних мають виключно уповноважені особи, зокрема:</p>
<ul>
<li>обробники даних (на підставі договорів за ст. 28 GDPR),</li>
<li>постачальники IT (хостинг, e-mail, хмарні обчислення),</li>
<li>постачальники юридичних, бухгалтерських та консультаційних послуг,</li>
<li>оператори платежів і кур’єрських послуг,</li>
<li>органи державної влади (на підставі чинного законодавства),</li>
<li>роботодавці (лише за дією користувача),</li>
<li>партнери з освіти та сертифікації.</li>
</ul>
<p><strong>Міжнародна передача даних</strong> здійснюється із заходами захисту відповідно до ст. 44 і далі GDPR (рішення Комісії, стандартні договірні положення).</p>`,
  },
  {
    heading: "4. Права суб’єкта даних",
    html: `<p>Кожна особа має право на:</p>
<ul>
<li><strong>доступ</strong> до своїх даних,</li>
<li><strong>виправлення</strong> неточних даних,</li>
<li><strong>видалення</strong> («право бути забутим»),</li>
<li><strong>обмеження обробки</strong>,</li>
<li><strong>перенесення даних</strong>,</li>
<li><strong>заперечення</strong> проти обробки,</li>
<li><strong>відкликання згоди</strong> у будь-який час,</li>
<li><strong>скаргу</strong> до Голови UODO (ul. Stawki 2, 00-193 Варшава, Польща).</li>
</ul>
<p>Контакт: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (відповідь упродовж не більше 1 місяця).</p>`,
  },
  {
    heading: "5. Строк зберігання даних",
    html: `<table>
<thead><tr><th>Тип даних</th><th>Строк зберігання</th></tr></thead>
<tbody>
<tr><td>Реєстраційні дані / CV</td><td>термін дії договору + 6 років</td></tr>
<tr><td>Бухгалтерські дані</td><td>5 років від кінця фінансового року</td></tr>
<tr><td>Маркетингові дані</td><td>до відкликання згоди</td></tr>
<tr><td>Технічні дані (логи, IP)</td><td>до 12 місяців з моменту останнього входу</td></tr>
<tr><td>Сертифікаційні дані</td><td>відповідно до галузевих вимог (5–10 років)</td></tr>
</tbody>
</table>
<p>Після завершення строку дані видаляються або анонімізуються, якщо законодавство не вимагає подальшого зберігання.</p>`,
  },
  {
    heading: "6. Заходи безпеки",
    html: `<h3>Технічні заходи</h3>
<ul>
<li>шифрування SSL/TLS (HTTPS),</li>
<li>складні паролі з періодичною ротацією,</li>
<li>багатофакторна автентифікація (MFA),</li>
<li>автоматичне завершення сеансу,</li>
<li>зашифровані резервні копії,</li>
<li>моніторинг входів і операцій,</li>
<li>обмежений доступ до баз даних.</li>
</ul>
<h3>Організаційні заходи</h3>
<ul>
<li>внутрішня політика захисту даних,</li>
<li>реєстр уповноважених осіб,</li>
<li>договори про обробку даних (DPA),</li>
<li>навчання персоналу,</li>
<li>індивідуальні права доступу.</li>
</ul>
<h3>Порушення захисту даних</h3>
<ul>
<li>документування у реєстрі порушень,</li>
<li>повідомлення UODO протягом 72 годин,</li>
<li>інформування суб’єкта даних (у разі високого ризику).</li>
</ul>`,
  },
  {
    heading: "7. Автоматизоване ухвалення рішень і профілювання",
    html: `<p>Розпорядник <strong>не ухвалює рішень</strong>, що ґрунтуються виключно на автоматизованій обробці (ст. 22 GDPR).</p>
<h3>Майбутні застосування (потребують прямої згоди)</h3>
<ul>
<li>автоматичне зіставлення CV із вакансіями,</li>
<li>оцінка відповідності кваліфікацій,</li>
<li>аналіз активності з метою персоналізації.</li>
</ul>
<p>Користувач матиме право на інформацію про алгоритм, оскарження рішення та втручання людини.</p>`,
  },
  {
    heading: "8. Файли cookies і технології відстеження",
    html: `<table>
<thead><tr><th>Тип</th><th>Мета</th><th>Тривалість</th><th>Згода</th></tr></thead>
<tbody>
<tr><td>Необхідні</td><td>робота сайту, вхід, сесія</td><td>до 12 місяців</td><td>не потрібна</td></tr>
<tr><td>Функціональні</td><td>збереження налаштувань</td><td>до 6 місяців</td><td>потрібна</td></tr>
<tr><td>Аналітичні</td><td>Google Analytics, Hotjar</td><td>до 12 місяців</td><td>потрібна</td></tr>
<tr><td>Маркетингові</td><td>Meta Pixel, Google Ads</td><td>до видалення / відкликання</td><td>потрібна</td></tr>
</tbody>
</table>
<p>Користувач може змінити налаштування cookies у браузері або через банер на сайті.</p>
<p><strong>Контакт:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

const ru = [
  {
    heading: "1. Контролер данных",
    html: `<p>FlexWelder Hub Sp. z o.o., юридический адрес: ul. Bojkowska 35A, 44-100 Гливице, Польша (ИНН: PL9662195817, Реестр: 0001120028), выступает контролером персональных данных. Контакт: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>`,
  },
  {
    heading: "2. Объем обрабатываемых данных",
    html: `<p>Обрабатываемые данные включают:</p>
<ul>
<li>идентификационные данные (имя, фамилия, национальный номер, дата рождения, гражданство),</li>
<li>контактные данные (e-mail, телефон, адрес проживания),</li>
<li>данные из документов, удостоверяющих личность,</li>
<li>профессиональные данные (CV, история занятости, сварочные квалификации),</li>
<li>технические данные (IP-адрес, cookies, информация об устройстве).</li>
</ul>
<h3>Цели обработки и правовые основания</h3>
<ul>
<li>оказание услуг (ст. 6 п. 1 пп. b GDPR),</li>
<li>проверка личности (ст. 6 п. 1 пп. b и c GDPR),</li>
<li>обработка обращений (ст. 6 п. 1 пп. a и b GDPR),</li>
<li>маркетинг (ст. 6 п. 1 пп. a GDPR — только с согласия),</li>
<li>защита от претензий (ст. 6 п. 1 пп. f GDPR),</li>
<li>обязательства по закону (ст. 6 п. 1 пп. c GDPR),</li>
<li>безопасность систем (ст. 6 п. 1 пп. f GDPR).</li>
</ul>
<p>Особые категории данных обрабатываются исключительно при наличии явного согласия (ст. 9 п. 2 пп. a GDPR).</p>`,
  },
  {
    heading: "3. Получатели персональных данных",
    html: `<p>Доступ к данным имеют только уполномоченные лица, в том числе:</p>
<ul>
<li>обработчики данных (на основании договоров по ст. 28 GDPR),</li>
<li>поставщики ИТ (хостинг, e-mail, облачные вычисления),</li>
<li>поставщики юридических, бухгалтерских и консультационных услуг,</li>
<li>операторы платежей и курьерские службы,</li>
<li>органы государственной власти (на основании закона),</li>
<li>работодатели (только по действию пользователя),</li>
<li>образовательные и сертификационные партнеры.</li>
</ul>
<p><strong>Международная передача данных</strong> осуществляется с гарантиями по ст. 44 и след. GDPR (решения Комиссии, стандартные договорные оговорки).</p>`,
  },
  {
    heading: "4. Права субъекта данных",
    html: `<p>Каждое лицо имеет право на:</p>
<ul>
<li><strong>доступ</strong> к своим данным,</li>
<li><strong>исправление</strong> неточных данных,</li>
<li><strong>удаление</strong> («право быть забытым»),</li>
<li><strong>ограничение обработки</strong>,</li>
<li><strong>переносимость данных</strong>,</li>
<li><strong>возражение</strong> против обработки,</li>
<li><strong>отзыв согласия</strong> в любой момент,</li>
<li>подать <strong>жалобу</strong> Председателю UODO (ul. Stawki 2, 00-193 Варшава, Польша).</li>
</ul>
<p>Контакт: <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> (ответ в течение не более 1 месяца).</p>`,
  },
  {
    heading: "5. Срок хранения данных",
    html: `<table>
<thead><tr><th>Тип данных</th><th>Срок хранения</th></tr></thead>
<tbody>
<tr><td>Регистрационные данные / CV</td><td>срок действия договора + 6 лет</td></tr>
<tr><td>Бухгалтерские данные</td><td>5 лет с конца финансового года</td></tr>
<tr><td>Маркетинговые данные</td><td>до отзыва согласия</td></tr>
<tr><td>Технические данные (логи, IP)</td><td>до 12 месяцев с последнего входа</td></tr>
<tr><td>Сертификационные данные</td><td>в соответствии с отраслевыми требованиями (5–10 лет)</td></tr>
</tbody>
</table>
<p>По истечении срока данные удаляются или анонимизируются, если иное не требуется по закону.</p>`,
  },
  {
    heading: "6. Меры безопасности",
    html: `<h3>Технические меры</h3>
<ul>
<li>шифрование SSL/TLS (HTTPS),</li>
<li>сложные пароли с периодической сменой,</li>
<li>многофакторная аутентификация (MFA),</li>
<li>автоматическое завершение сеанса,</li>
<li>зашифрованные резервные копии,</li>
<li>мониторинг входов и операций,</li>
<li>ограниченный доступ к базам данных.</li>
</ul>
<h3>Организационные меры</h3>
<ul>
<li>внутренняя политика защиты данных,</li>
<li>реестр уполномоченных лиц,</li>
<li>договоры на обработку данных (DPA),</li>
<li>обучение персонала,</li>
<li>индивидуальные права доступа.</li>
</ul>
<h3>Нарушения данных</h3>
<ul>
<li>документирование в реестре нарушений,</li>
<li>уведомление UODO в течение 72 часов,</li>
<li>информирование субъекта данных (при высоком риске).</li>
</ul>`,
  },
  {
    heading: "7. Автоматизированное принятие решений и профилирование",
    html: `<p>Контролер <strong>не принимает решений</strong>, основанных исключительно на автоматизированной обработке (ст. 22 GDPR).</p>
<h3>Будущие применения (требуют явного согласия)</h3>
<ul>
<li>автоматическое сопоставление CV с вакансиями,</li>
<li>оценка соответствия квалификаций,</li>
<li>анализ активности для персонализации.</li>
</ul>
<p>Пользователь будет иметь право на информацию об алгоритме, оспаривание решения и вмешательство человека.</p>`,
  },
  {
    heading: "8. Файлы cookies и технологии отслеживания",
    html: `<table>
<thead><tr><th>Тип</th><th>Цель</th><th>Срок</th><th>Согласие</th></tr></thead>
<tbody>
<tr><td>Необходимые</td><td>работа сайта, вход, сессия</td><td>до 12 месяцев</td><td>не требуется</td></tr>
<tr><td>Функциональные</td><td>сохранение настроек</td><td>до 6 месяцев</td><td>требуется</td></tr>
<tr><td>Аналитические</td><td>Google Analytics, Hotjar</td><td>до 12 месяцев</td><td>требуется</td></tr>
<tr><td>Маркетинговые</td><td>Meta Pixel, Google Ads</td><td>до удаления / отзыва</td><td>требуется</td></tr>
</tbody>
</table>
<p>Пользователь может изменить настройки cookies в браузере или в баннере на сайте.</p>
<p><strong>Контакт:</strong> <a href="mailto:office@flexwelder.com">office@flexwelder.com</a></p>`,
  },
];

export const privacyContent: ContentMap = {
  pl,
  en,
  de,
  fr,
  es,
  it,
  nl,
  uk,
  ru,
};
