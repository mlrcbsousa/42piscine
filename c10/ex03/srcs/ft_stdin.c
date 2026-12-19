/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_stdin.c                                         :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: manuel <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/29 03:20:25 by manuel            #+#    #+#             */
/*   Updated: 2021/02/04 23:49:47 by manuel           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include "ft.h"

void	ft_stdin(t_app *self)
{
	int		size;
	char	buf[BUF_SIZE];

	size = read(STDIN, buf, BUF_SIZE);
	while (size > 0)
	{
		feed(self, buf, size);
		size = read(STDIN, buf, BUF_SIZE);
	}
}
