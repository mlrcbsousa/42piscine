/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_print_combn.c                                   :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/07 03:00:05 by msousa            #+#    #+#             */
/*   Updated: 2021/01/09 03:30:24 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <unistd.h>

void	print_combn(char *digits, int n, int pos, char start)
{
	while (start <= '9' - (n - 1 - pos))
	{
		digits[pos] = start;
		if (pos == n - 1)
		{
			write(1, digits, n);
			if (digits[0] != '9' - n + 1)
				write(1, ", ", 2);
		}
		else
			print_combn(digits, n, pos + 1, start + 1);
		start++;
	}
}

void	ft_print_combn(int n)
{
	char	digits[10];

	if (n < 1 || n > 9)
		return ;
	print_combn(digits, n, 0, '0');
}
