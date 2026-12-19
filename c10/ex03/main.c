/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   main.c                                             :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: manuel <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/25 00:06:04 by manuel            #+#    #+#             */
/*   Updated: 2021/02/04 23:37:55 by manuel           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include "ft.h"

int	main(int argc, char **argv)
{
	t_app	self;
	int		i;

	self = (t_app){0};
	self.name = argv[0];
	i = 1;
	if (argc > 1 && argv[1][0] == '-' && argv[1][1] == 'C' && !argv[1][2])
	{
		self.cflag = true;
		i++;
	}
	if (i == argc)
		ft_stdin(&self);
	while (i < argc)
		ft_display_file(&self, argv[i++]);
	finish(&self);
	return (self.error);
}
