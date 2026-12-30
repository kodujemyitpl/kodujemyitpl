# Ocena gotowości do wdrożenia AI w dużej organizacji

**Marcin Słowiński** · [Profil](README.pl.md) · [English](AI-DEPLOYMENT-REVIEW.md) · [Kontakt](mailto:kodujemyit@gmail.com)

Przed uruchomieniem systemu stawiam jedno pytanie. **Na jakie działania wyrażamy zgodę, w czyim imieniu, na jakich danych i w jakiej sytuacji tę zgodę wycofamy?**

Ten wzór pomaga zespołowi kierującemu wdrożeniem udokumentować decyzję. Zakres testów i progi akceptacji zależą od skutków błędu. Włączenie kolejnej spółki, zmiana źródła danych, modelu lub uprawnień narzędzia to powody do ponownej oceny.

## 1. Ustal zakres decyzji

| Pytanie | Materiał do oceny | Kto odpowiada |
| --- | --- | --- |
| Jaki wynik uzasadnia finansowanie? | Wynik wyjściowy, cel, pełny koszt utrzymania i okres pomiaru | Sponsor biznesowy |
| W jakich granicach może działać system? | Jednostki organizacyjne, kategorie danych, konta, dozwolone operacje i wyłączenia | Osoba odpowiedzialna za proces |
| Co rzeczywiście przetestowano? | Wersja zestawu testów, skutki błędów, wyniki poszczególnych scenariuszy i nierozwiązane wyjątki | Lider techniczny |
| Czy system może przekroczyć uprawnienia? | Rzeczywiste uprawnienia, wyniki testów izolacji, zapisy akceptacji i kontrola dostępu po stronie każdej integracji | Osoba odpowiedzialna za bezpieczeństwo |
| Jak ograniczyć skutki awarii? | Wynik próby zatrzymania, tryb ręczny, czas odtworzenia działania i ścieżka eskalacji | Osoba odpowiedzialna za utrzymanie |
| Kto akceptuje pozostałe ryzyko? | Lista ryzyk, osoba decyzyjna, termin ważności zgody i przesłanki ponownej oceny | Osoba upoważniona do akceptacji ryzyka |

## 2. Porównaj warianty

- **Uruchomić** w określonym zakresie, gdy osoby odpowiedzialne zaakceptują wyniki testów i ryzyko, które pozostaje po zastosowaniu zabezpieczeń.
- **Ograniczyć** dostęp do wybranych użytkowników, danych lub operacji. Zapisz, jak system egzekwuje ograniczenie, kto to sprawdził i kto może je znieść.
- **Wstrzymać** zmianę, gdy nie można potwierdzić kluczowego zabezpieczenia. Wskaż, czego brakuje, kto ma to dostarczyć i kiedy decyzja wróci pod obrady.

## 3. Zapisz, co się zmieniło

> **Przykładowa decyzja o rozszerzeniu wdrożenia na drugą spółkę**
>
> **Decyzja.** Kontynuujemy obecny pilotaż. Wstrzymujemy rozszerzenie.
>
> **Powód.** Proponowane konto techniczne może zmieniać dane innych spółek. W pilotażu nie testowano tego konta.
>
> **Warunki wznowienia.** Ograniczenie konta do jednej spółki. Pozytywny wynik dozwolonej operacji i potwierdzona odmowa operacji na danych innej spółki w teście z danymi syntetycznymi. Udana próba zatrzymania integracji.
>
> **Kolejna ocena.** Zespół techniczny przedstawia wyniki, a zespół bezpieczeństwa sprawdza skuteczność ograniczeń. Sponsor biznesowy wspólnie z zespołem utrzymania wraca do decyzji przed zmianą dostępu.

[Jak sprawdzić, czy agent AI stracił dostęp · Interaktywna oś czasu i 10 prób odbiorowych](https://kodujemyitpl.github.io/kodujemyitpl/pl/bezpieczenstwo-agentow-ai/)

## 4. Wzór do protokołu ze spotkania

```text
Data decyzji i osoba odpowiedzialna
System, model, narzędzia i oceniane wersje
Zatwierdzeni użytkownicy, dane i działania
Wyraźne wyłączenia
Cel biznesowy, wynik wyjściowy i okres pomiaru
Sprawdzone materiały i otwarte wyjątki
Decyzja i uzasadnienie
Ograniczenia, osoby odpowiedzialne i terminy
Warunki zatrzymania, tryb awaryjny i uprawnienia do wznowienia
Osoba akceptująca ryzyko i termin kolejnej oceny
```

Wzór przedstawia moje podejście. [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/) opisuje zarządzanie ryzykiem w cyklu życia AI. [OWASP o nadmiernej autonomii agentów](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) omawia wpływ uprawnień i samodzielności agenta na zakres jego działań.
