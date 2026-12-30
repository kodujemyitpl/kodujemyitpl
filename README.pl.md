<img src="assets/banner.png" width="100%" alt="Full-stack Developer · TypeScript, React, Node.js, PostgreSQL · Agenci AI i bezpieczne wdrażanie AI w firmach">

[Otwórz aplikację](https://kodujemyitpl.github.io/ClaimReel/?lang=pl&yt=drOg1MMECHI&t=33) · [Kod źródłowy](https://github.com/kodujemyitpl/ClaimReel) · [Pobierz wersję offline](https://github.com/kodujemyitpl/ClaimReel/releases/latest) · [English](https://github.com/kodujemyitpl)

Jako **Full-stack Developer** tworzę aplikacje w **TypeScript** z wykorzystaniem **React, Node.js i PostgreSQL**. Buduję **agentów AI** i pomagam firmom bezpiecznie wdrażać AI.

W projektach sprawdzam, jak wychwycić błędy modelu i które decyzje powinny wymagać zgody człowieka.

## Lie Detector Lab

**Czy model może się pomylić, gdy 82% drzew głosuje tak samo?** W [polskim demo](https://kodujemyitpl.github.io/ClaimReel/?lang=pl) wybierz **06 · Prawda**. Już w pierwszej próbce 83 ze 101 drzew błędnie przypisują mówiącemu rolę „kłamstwo”.

[![Lie Detector Lab odtwarza wywiad z Dario Amodeim i pokazuje odczyty głosu oraz postawy](https://raw.githubusercontent.com/kodujemyitpl/ClaimReel/main/docs/preview.png)](https://kodujemyitpl.github.io/ClaimReel/?lang=pl&yt=drOg1MMECHI&t=33)

*Zrzut z działania aplikacji na [wywiadzie 60 Minutes z Dario Amodeim](https://www.youtube.com/watch?v=drOg1MMECHI&t=33s). Wskaźniki pokazują głosy modelu i odsetek klatek z określonym gestem. Żaden nie określa prawdopodobieństwa kłamstwa.*

W Chrome na komputerze [otwórz wywiad](https://kodujemyitpl.github.io/ClaimReel/?lang=pl&yt=drOg1MMECHI&t=33), kliknij **Analizuj film** i udostępnij bieżącą kartę z dźwiękiem. Możesz też otworzyć własne nagranie w [wersji offline](https://github.com/kodujemyitpl/ClaimReel/releases/latest).

| Co Cię interesuje? | Gdzie zajrzeć? |
| --- | --- |
| **Głos** | [Kod analizy dźwięku](https://github.com/kodujemyitpl/ClaimReel/blob/main/docs/acoustic.js) oblicza 28 cech dwusekundowej próbki. |
| **Sylwetka** | [MoveNet i TensorFlow.js](https://github.com/kodujemyitpl/ClaimReel/blob/main/docs/pose.js) śledzą punkty sylwetki. Na zbliżeniach aplikacja może przejść na pomiar ułożenia głowy. |
| **Fakty** | [Otwórz przykładowy raport](https://kodujemyitpl.github.io/ClaimReel/?lang=pl&view=review) i sprawdź, dlaczego w dziewiątej sekundzie zmienia się podsumowanie. |
| **Test** | [Zobacz wyniki](https://github.com/kodujemyitpl/ClaimReel/blob/main/MODEL.md) dla 40 osób spoza treningu. Średnia trafność dla obu klas wyniosła **56,9%** w kontrolowanym badaniu z odgrywaniem ról w języku indonezyjskim. |

## Pozostałe projekty

- **[VoiceLink](https://kodujemyitpl.github.io/voicelink-demo/)** · Interaktywny prototyp obsługi wizyty z perspektywy pacjenta i rejestracji. Jeśli chcesz przejść przez formularz, użyj wyłącznie fikcyjnych danych. [Repozytorium](https://github.com/kodujemyitpl/voicelink-demo).
- **[RoasForge](https://github.com/kodujemyitpl/RoasForge)** · Koncepcja narzędzia, które proponuje zmiany kampanii Google i Meta na podstawie zysku sklepu. O wdrożeniu propozycji decyduje człowiek.

## Współpraca

Zgłoszenia przyjmuję po polsku i angielsku. Przy błędzie odtwarzacza podaj wersję przeglądarki, czas nagrania i opis tego, co się stało. Pomiń prywatne pliki i dane osobowe.

[Zgłoś błąd](https://github.com/kodujemyitpl/ClaimReel/issues/new/choose) · [Jak wprowadzić zmianę](https://github.com/kodujemyitpl/ClaimReel/blob/main/CONTRIBUTING.md) · [Testy](https://github.com/kodujemyitpl/ClaimReel/actions/workflows/checks.yml) · [Zgłoś podatność prywatnie](https://github.com/kodujemyitpl/ClaimReel/security/advisories/new)
