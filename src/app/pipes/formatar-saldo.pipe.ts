import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatarSaldo'
})
export class FormatarSaldoPipe implements PipeTransform {

  transform(value: any): string {
    if (!value || typeof value !== 'object') return '';

    const { hours = 0, minutes = 0, seconds = 0 } = value;

    // Verifica se é negativo
    const negativo = hours < 0 || minutes < 0 || seconds < 0;

    // Usa valores absolutos para formatar
    const h = Math.abs(hours);
    const m = Math.abs(minutes);
    const s = Math.abs(seconds);

    const formatado = `${negativo ? '-' : ''}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    return formatado;
  }

}