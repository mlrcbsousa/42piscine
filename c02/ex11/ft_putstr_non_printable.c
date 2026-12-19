/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_putstr_non_printable.c                          :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/11 00:23:11 by msousa            #+#    #+#             */
/*   Updated: 2021/01/11 02:08:14 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <unistd.h>

void	ft_putstr_non_printable(char *str)
{
	unsigned char	c;
	char			hex[3];

	while (*str != '\0')
	{
		c = (unsigned char)*str;
		if (c >= 32 && c <= 126)
			write(1, str, 1);
		else
		{
			hex[0] = '\\';
			hex[1] = "0123456789abcdef"[c / 16];
			hex[2] = "0123456789abcdef"[c % 16];
			write(1, hex, 3);
		}
		str++;
	}
}
